package com.finstack.pages;

import com.finstack.base.Config;
import java.util.List;
import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.WebElement;
import org.openqa.selenium.support.ui.ExpectedConditions;

public class LoginPage extends BasePage {

  private static final By HEADING = By.xpath("//h2[normalize-space()='Welcome back']");
  private static final By EMAIL = By.id("email");
  private static final By PASSWORD = By.id("password");
  private static final By SIGN_IN = button("Sign In");
  private static final By PASSCODE_TAB = By.xpath("//*[@role='tab' and normalize-space()='Passcode']");
  private static final By PASSCODE_DIGITS = By.cssSelector("input[inputmode='numeric']");
  private static final By ERROR = By.xpath("//div[contains(@class,'bg-red-50')]//p");

  public LoginPage(WebDriver driver) {
    super(driver);
  }

  public LoginPage open() {
    driver.get(Config.baseUrl() + "/login");
    visible(HEADING);
    return this;
  }

  public DashboardPage signInWithEmail(String email, String password) {
    type(EMAIL, email);
    type(PASSWORD, password);
    click(SIGN_IN);
    return new DashboardPage(driver).waitUntilLoaded();
  }

  public void enterPasscode(String code) {
    click(PASSCODE_TAB);
    List<WebElement> digits = wait.until(ExpectedConditions.numberOfElementsToBe(PASSCODE_DIGITS, code.length()));
    for (int i = 0; i < code.length(); i++) {
      digits.get(i).sendKeys(String.valueOf(code.charAt(i)));
    }
  }

  public DashboardPage signInWithPasscode(String code) {
    enterPasscode(code);
    return new DashboardPage(driver).waitUntilLoaded();
  }

  public String errorMessage() {
    return textOf(ERROR);
  }

  public boolean isDisplayed() {
    return isVisible(HEADING);
  }
}
