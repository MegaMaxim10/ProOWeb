package com.prooweb.generated.system.infrastructure.config;

import com.prooweb.generated.system.application.process.runtime.handlers.AutomaticHandler;
import com.prooweb.generated.system.application.process.runtime.port.in.ProcessRuntimeEngineUseCase;
import com.prooweb.generated.system.application.process.runtime.port.out.ProcessRuntimeStorePort;
import com.prooweb.generated.system.application.process.runtime.service.ProcessRuntimeEngineService;
import java.util.List;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class ProcessRuntimeModuleConfig {
  @Bean
  ProcessRuntimeEngineUseCase processRuntimeEngineUseCase(
    ProcessRuntimeStorePort processRuntimeStorePort,
    List<AutomaticHandler> automaticHandlers
  ) {
    return new ProcessRuntimeEngineService(processRuntimeStorePort, automaticHandlers);
  }
}
