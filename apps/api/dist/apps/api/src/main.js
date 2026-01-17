"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const core_1 = require("@nestjs/core");
const app_module_1 = require("./app.module");
const swagger_1 = require("@nestjs/swagger");
const fs_1 = require("fs");
const corsOrigins = (process.env.FRONTEND_ORIGIN ?? '').split(',').filter((o) => o.length > 0);
async function bootstrap() {
    const app = await core_1.NestFactory.create(app_module_1.AppModule);
    if (corsOrigins.length > 0) {
        app.enableCors({
            origin: corsOrigins,
            credentials: true
        });
    }
    else {
        app.enableCors();
    }
    const config = new swagger_1.DocumentBuilder()
        .setTitle('SmartSpend+ API')
        .setDescription('SmartSpend+ budgeting and pantry API')
        .setVersion('1.0.0')
        .addBearerAuth()
        .build();
    const document = swagger_1.SwaggerModule.createDocument(app, config);
    swagger_1.SwaggerModule.setup('api-docs', app, document);
    const uploadDir = process.env.UPLOAD_DIR ?? './uploads';
    if (!(0, fs_1.existsSync)(uploadDir)) {
        (0, fs_1.mkdirSync)(uploadDir, { recursive: true });
    }
    await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
//# sourceMappingURL=main.js.map