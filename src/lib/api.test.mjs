import test from "node:test";
import assert from "node:assert/strict";
import {
  adminLogin,
  getAdminMe,
  getAdminToken,
  submitApplication,
} from "./api.ts";

function installBrowserMocks(fetchImpl) {
  const previousFetch = globalThis.fetch;
  const previousStorage = globalThis.localStorage;
  const values = new Map();
  globalThis.localStorage = {
    getItem: (key) => values.get(key) ?? null,
    setItem: (key, value) => values.set(key, String(value)),
    removeItem: (key) => values.delete(key),
  };
  globalThis.fetch = fetchImpl;
  return () => {
    if (previousFetch === undefined) delete globalThis.fetch;
    else globalThis.fetch = previousFetch;
    if (previousStorage === undefined) delete globalThis.localStorage;
    else globalThis.localStorage = previousStorage;
  };
}

test("admin login rejects merchant accounts without persisting their token", async () => {
  const restore = installBrowserMocks(async () => Response.json({
    token: "merchant-token",
    user: { id: "u1", email: "merchant@example.test", role: "MERCHANT" },
  }));
  try {
    await assert.rejects(adminLogin("merchant@example.test", "password"), /Admin access required/);
    assert.equal(getAdminToken(), null);
  } finally {
    restore();
  }
});

test("admin login stores the bearer token only after ADMIN role is confirmed", async () => {
  const restore = installBrowserMocks(async (url, init) => {
    assert.match(String(url), /\/api\/auth\/login$/);
    assert.equal(init.method, "POST");
    assert.deepEqual(JSON.parse(init.body), { email: "admin@example.test", password: "secret" });
    return Response.json({
      token: "admin-token",
      user: { id: "u2", email: "admin@example.test", role: "ADMIN" },
    });
  });
  try {
    const result = await adminLogin("admin@example.test", "secret");
    assert.equal(result.user.role, "ADMIN");
    assert.equal(getAdminToken(), "admin-token");
  } finally {
    restore();
  }
});

test("authenticated admin identity request sends the stored bearer token", async () => {
  let captured;
  const restore = installBrowserMocks(async (url, init) => {
    captured = { url: String(url), authorization: new Headers(init.headers).get("Authorization") };
    return Response.json({ user: { id: "u2", email: "admin@example.test", role: "ADMIN", merchantId: null } });
  });
  try {
    globalThis.localStorage.setItem("emerchant_admin_token", "test-token");
    const result = await getAdminMe();
    assert.match(captured.url, /\/api\/auth\/me$/);
    assert.equal(captured.authorization, "Bearer test-token");
    assert.equal(result.user.role, "ADMIN");
  } finally {
    restore();
  }
});

test("public merchant application submission does not attach an admin bearer token", async () => {
  let captured;
  const restore = installBrowserMocks(async (url, init) => {
    captured = { url: String(url), headers: new Headers(init.headers), body: JSON.parse(init.body) };
    return Response.json({ application: { id: "app-1" } });
  });
  try {
    globalThis.localStorage.setItem("emerchant_admin_token", "must-not-be-sent");
    await submitApplication({
      businessName: "Test Shop",
      contactName: "Test Contact",
      email: "shop@example.test",
      phone: "+94770000000",
      bankName: "Test Bank",
      accountNumber: "1234567890",
      plan: "STARTER",
    });
    assert.match(captured.url, /\/api\/public\/applications$/);
    assert.equal(captured.headers.has("Authorization"), false);
    assert.equal(captured.body.businessName, "Test Shop");
  } finally {
    restore();
  }
});
