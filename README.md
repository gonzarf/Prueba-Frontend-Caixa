## Instrucciones para ejecutar el proyecto

1.  Clonar el repositorio
2.  Acceder al directorio
3.  Instalar dependencias
4.  Ejecutar la app

## Arquitectura y decisiones técnicas
### Arquitectura

- components/ → Componentes reutilizables
- pages/ → Vistas principales
- services/ → Consumo API
- types/ → Tipos
- css → Estilos 

Esta organización permite que cada parte tenga una responsabilidad clara, separando las responsabilidades.

### Decisiones técnicas

- Lógica de acceso a datos centralizada en services para desacoplar los componentes.
- Filtrado realizado en el backend mediante query params para mantener la paginación correcta.
- Favoritos persistentes usando localStorage, almacenando únicamente los IDs.
- CSS nativo sin librerías externas para mantener la simplicidad del proyecto.

### Posibles mejoras
- Implementar tests unitarios
- Mejorar el manejo de errores
- Mantener filtros al navegar
- Enrutado basado en archivos
- Uso de OpenAPI