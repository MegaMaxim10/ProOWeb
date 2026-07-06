package com.prooweb.generated.system.application.process.runtime.handlers;

import java.util.HashMap;
import java.util.Map;
import org.springframework.stereotype.Component;

@Component
public class ReapprovisionnementStockProcessV1AutomaticHandlers implements AutomaticHandler {
  private static final String TASK_TYPE_KEY = "custom.updateStockAfterReception";

  @Override
  public String taskTypeKey() {
    return TASK_TYPE_KEY;
  }

  @Override
  public Map<String, Object> handle(Map<String, Object> inputData, Map<String, Object> configuration) {
    Map<String, Object> output = new HashMap<>();

    String produitReference = asString(inputData.get("produitReference"), "");
    String quantiteRecueStr = asString(inputData.get("quantiteRecue"), "0");
    String stockActuelStr = asString(inputData.get("stockActuel"), "0");

    double quantiteRecue;
    double stockActuel;
    try {
      quantiteRecue = Double.parseDouble(quantiteRecueStr);
    } catch (NumberFormatException e) {
      quantiteRecue = 0.0;
    }
    try {
      stockActuel = Double.parseDouble(stockActuelStr);
    } catch (NumberFormatException e) {
      stockActuel = 0.0;
    }

    double nouveauStock = stockActuel + quantiteRecue;

    output.put("status", "STOCK_UPDATED");
    output.put("produitReference", produitReference);
    output.put("ancienStock", stockActuel);
    output.put("quantiteRecue", quantiteRecue);
    output.put("nouveauStock", nouveauStock);

    return output;
  }

  private String asString(Object value, String defaultValue) {
    if (value == null) return defaultValue;
    if (value instanceof String s) return s;
    return value.toString();
  }
}
