package com.finstack.base;

import com.finstack.pages.LoginPage;
import org.openqa.selenium.WebDriver;
import org.testng.annotations.AfterMethod;
import org.testng.annotations.BeforeMethod;

/** Fresh browser per test so every case is independent and can run in parallel. */
public abstract class BaseTest {

  protected static final String DEMO_EMAIL = "john.doe@finstack.com";
  protected static final String DEMO_PASSWORD = "Demo@123";
  protected static final String DEMO_PASSCODE = "123456";

  @BeforeMethod(alwaysRun = true)
  public void startBrowser() {
    DriverFactory.start();
  }

  @AfterMethod(alwaysRun = true)
  public void stopBrowser() {
    DriverFactory.quit();
  }

  protected WebDriver driver() {
    return DriverFactory.get();
  }

  protected LoginPage openLogin() {
    return new LoginPage(driver()).open();
  }
}
