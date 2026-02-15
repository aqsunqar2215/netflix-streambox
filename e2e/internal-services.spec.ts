import { expect, test } from "@playwright/test";

test("internal services: auth, titles, my-list", async ({ request }) => {
  const seed = Date.now();
  const fullName = `Service Tester ${seed}`;
  const email = `service.tester.${seed}@example.com`;
  const password = "StrongPass123!";

  const meBefore = await request.get("/api/auth/me");
  expect(meBefore.status()).toBe(401);

  const myListBefore = await request.get("/api/my-list");
  expect(myListBefore.status()).toBe(401);

  const titlesResponse = await request.get("/api/titles");
  expect(titlesResponse.status()).toBe(200);
  const titlesPayload = (await titlesResponse.json()) as { titles: Array<{ id: string; slug: string }> };
  expect(Array.isArray(titlesPayload.titles)).toBeTruthy();
  expect(titlesPayload.titles.length).toBeGreaterThan(0);

  const registerResponse = await request.post("/api/auth/register", {
    data: { fullName, email, password },
  });
  expect(registerResponse.status()).toBe(200);
  const registerPayload = (await registerResponse.json()) as { user: { email: string; id: string } };
  expect(registerPayload.user.email).toBe(email);
  expect(registerPayload.user.id).toBeTruthy();
  const setCookieHeader = registerResponse.headers()["set-cookie"];
  const tokenMatch = setCookieHeader?.match(/nf_session=([^;]+)/);
  expect(tokenMatch).toBeTruthy();
  const authCookie = `nf_session=${tokenMatch?.[1]}`;

  const duplicateRegisterResponse = await request.post("/api/auth/register", {
    data: { fullName, email, password },
  });
  expect(duplicateRegisterResponse.status()).toBe(400);

  const meAfterRegister = await request.get("/api/auth/me", {
    headers: { Cookie: authCookie },
  });
  expect(meAfterRegister.status()).toBe(200);
  const mePayload = (await meAfterRegister.json()) as { user: { email: string; fullName: string } };
  expect(mePayload.user.email).toBe(email);
  expect(mePayload.user.fullName).toBe(fullName);

  const titleId = titlesPayload.titles[0].id;
  const addMyListResponse = await request.post("/api/my-list", {
    headers: { Cookie: authCookie },
    data: { titleId },
  });
  expect(addMyListResponse.status()).toBe(200);

  const myListAfterAdd = await request.get("/api/my-list", {
    headers: { Cookie: authCookie },
  });
  expect(myListAfterAdd.status()).toBe(200);
  const myListAfterAddPayload = (await myListAfterAdd.json()) as { titleIds: string[] };
  expect(myListAfterAddPayload.titleIds).toContain(titleId);

  const removeMyListResponse = await request.delete("/api/my-list", {
    headers: { Cookie: authCookie },
    data: { titleId },
  });
  expect(removeMyListResponse.status()).toBe(200);

  const myListAfterRemove = await request.get("/api/my-list", {
    headers: { Cookie: authCookie },
  });
  expect(myListAfterRemove.status()).toBe(200);
  const myListAfterRemovePayload = (await myListAfterRemove.json()) as { titleIds: string[] };
  expect(myListAfterRemovePayload.titleIds).not.toContain(titleId);

  const logoutResponse = await request.post("/api/auth/logout", {
    headers: { Cookie: authCookie },
  });
  expect(logoutResponse.status()).toBe(200);

  const meAfterLogout = await request.get("/api/auth/me");
  expect(meAfterLogout.status()).toBe(401);

  const loginWrongPassResponse = await request.post("/api/auth/login", {
    data: { email, password: "WrongPass123!" },
  });
  expect(loginWrongPassResponse.status()).toBe(401);

  const loginResponse = await request.post("/api/auth/login", {
    data: { email, password },
  });
  expect(loginResponse.status()).toBe(200);
});
