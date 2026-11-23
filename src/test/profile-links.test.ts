import { describe, expect, it } from "vitest";
import { INSTAGRAM_DM_URL, INSTAGRAM_PROFILE_URL, LINKEDIN_URL } from "@/lib/profile";

describe("contact links", () => {
  it("contact button opens an Instagram chat with dietitian_abeeer", () => {
    expect(INSTAGRAM_DM_URL).toBe("https://ig.me/m/dietitian_abeeer");
  });

  it("Instagram profile link opens the requested account page", () => {
    expect(INSTAGRAM_PROFILE_URL).toBe(
      "https://www.instagram.com/dietitian_abeeer?srtk=dzlqdndpMXdoeTcx&utm_source=qr",
    );
  });

  it("LinkedIn icon points to Abeer's LinkedIn page", () => {
    expect(LINKEDIN_URL).toBe("https://www.linkedin.com/in/abeer-zain-1a4945396");
  });
});
