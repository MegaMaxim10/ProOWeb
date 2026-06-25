package com.prooweb.generated.system.infrastructure.config;

import com.prooweb.generated.system.application.process.runtime.port.in.ProcessRuntimeEngineUseCase;
import com.prooweb.generated.system.application.process.runtime.port.out.ProcessRuntimeStorePort;
import com.prooweb.generated.system.application.process.runtime.service.ProcessRuntimeEngineService;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class ProcessRuntimeModuleConfig {
  @Bean
  ProcessRuntimeEngineUseCase processRuntimeEngineUseCase(ProcessRuntimeStorePort processRuntimeStorePort) {
    return new ProcessRuntimeEngineService(processRuntimeStorePort);
  }
}
