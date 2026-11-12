package com.finstack.tests;

import static org.testng.Assert.assertEquals;
import static org.testng.Assert.assertTrue;

import com.finstack.base.BaseTest;
import com.finstack.pages.DashboardPage;
import com.finstack.pages.LoginPage;
import org.testng.annotations.Test;

public class AuthTest extends BaseTest {

  @Test(description = "TC-01 Customer signs in with email and password and lands on the dashboard")
  public void signInWithEmail() {
    DashboardPage dashboard = openLogin().signInWithEmail(DEMO_EMAIL, DEMO_PASSWORD);

    assertEquals(dashboard.greeting(), "Good morning, John");
    assertTrue(dashboard.showsSubtitle(), "Dashboard subtitle should be visible");
    assertTrue(dashboard.signedInUser().contains("John Doe"), "Header should show the signed-in user");
  }

  @Test(description = "TC-02 Customer signs in with the 6-digit passcode")
  public void signInWithPasscode() {
    DashboardPage dashboard = openLogin().signInWithPasscode(DEMO_PASSCODE);

    assertEquals(dashboard.greeting(), "Good morning, John");
  }

  @Test(description = "TC-03 A wrong passcode is rejected with an error")
  public void wrongPasscodeIsRejected() {
    LoginPage login = openLogin();
    login.enterPasscode("000000");

    assertEquals(login.errorMessage(), "Invalid passcode. Try 123456 for demo.");
    assertTrue(login.isDisplayed(), "Customer should stay on the login screen");
  }
}
