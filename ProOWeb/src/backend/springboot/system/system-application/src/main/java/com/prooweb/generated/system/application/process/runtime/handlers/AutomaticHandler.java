package com.prooweb.generated.system.application.process.runtime.handlers;

import java.util.Map;

public interface AutomaticHandler {
  String taskTypeKey();
  Map<String, Object> handle(Map<String, Object> inputData, Map<String, Object> configuration);
}
