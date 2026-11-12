package com.finstack.base;

/** Run-time settings, read from -D system properties or environment variables. */
public final class Config {

  private Config() {}

  public static String baseUrl() {
    return value("baseUrl", "BASE_URL", "http://localhost:5000");
  }

  public static boolean onBrowserStack() {
    return Boolean.parseBoolean(value("browserstack", "BROWSERSTACK", "false"));
  }

  public static boolean headless() {
    return Boolean.parseBoolean(value("headless", "HEADLESS", "true"));
  }

  private static String value(String property, String env, String fallback) {
    String fromProperty = System.getProperty(property);
    if (fromProperty != null && !fromProperty.isBlank()) {
      return fromProperty;
    }
    String fromEnv = System.getenv(env);
    return fromEnv != null && !fromEnv.isBlank() ? fromEnv : fallback;
  }
}
