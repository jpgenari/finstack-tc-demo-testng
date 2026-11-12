package com.finstack.pages;

import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;

/** The notification toast shown in the top-right corner after an action. */
public class Toast extends BasePage {

  public Toast(WebDriver driver) {
    super(driver);
  }

  private static By title(String title) {
    return By.xpath("//*[@data-slot='alert-title' and normalize-space()=" + literal(title) + "]");
  }

  private static By messageFor(String title) {
    return By.xpath("//*[@data-slot='alert-title' and normalize-space()=" + literal(title)
        + "]/following-sibling::*[@data-slot='alert-description']");
  }

  public boolean isShown(String title) {
    return isVisible(title(title));
  }

  public String message(String title) {
    return textOf(messageFor(title));
  }
}
