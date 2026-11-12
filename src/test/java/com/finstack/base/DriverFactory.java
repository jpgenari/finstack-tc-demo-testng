package com.finstack.base;

import java.net.MalformedURLException;
import java.net.URL;
import java.time.Duration;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.chrome.ChromeDriver;
import org.openqa.selenium.chrome.ChromeOptions;
import org.openqa.selenium.remote.RemoteWebDriver;

/** One WebDriver per test thread. Local Chrome by default, BrowserStack with -P browserstack. */
public final class DriverFactory {

  private static final ThreadLocal<WebDriver> DRIVER = new ThreadLocal<>();

  private DriverFactory() {}

  public static WebDriver get() {
    return DRIVER.get();
  }

  public static void start() {
    WebDriver driver = Config.onBrowserStack() ? remote() : local();
    driver.manage().timeouts().pageLoadTimeout(Duration.ofSeconds(60));
    DRIVER.set(driver);
  }

  public static void quit() {
    WebDriver driver = DRIVER.get();
    if (driver != null) {
      driver.quit();
      DRIVER.remove();
    }
  }

  private static WebDriver local() {
    ChromeOptions options = new ChromeOptions();
    if (Config.headless()) {
      options.addArguments("--headless=new");
    }
    options.addArguments("--window-size=1440,900");
    return new ChromeDriver(options);
  }

  // Platform, build name, Local tunnel and credentials are injected by the
  // browserstack-java-sdk agent from browserstack.yml.
  private static WebDriver remote() {
    try {
      return new RemoteWebDriver(new URL("https://hub.browserstack.com/wd/hub"), new ChromeOptions());
    } catch (MalformedURLException e) {
      throw new IllegalStateException(e);
    }
  }
}
