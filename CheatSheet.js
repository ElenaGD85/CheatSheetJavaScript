JavaScript Regex & Validación Cheat Sheet
 Validación de texto
 /^[a-zA-Z]+$/ // Solo letras (A-Z, a-z)
 /^[A-Z]+$/ // Solo mayúsculas
 /^[a-z]+$/ // Solo minúsculas
 /^[a-zA-Z ]+$/ // Letras + espacios
 /^[a-zA-ZñÑáéíóúÁÉÍÓÚ]+$/ // Letras con acentos y ñ
 Números
 /^[0-9]+$/ // Solo números enteros
 /^\d{4}$/ // Exactamente 4 dígitos (ej: año)
 /^\d+(\.\d{1,2})?$/ // Número decimal con 1 o 2 decimales
 Alfanuméricos
 /^[a-zA-Z0-9]+$/ // Letras y números
 /^[a-zA-Z0-9 ]+$/ // Letras, números y espacios
 Email (básico)
 /^[\w.-]+@[\w.-]+\.\w{2,}$/ // usuario@dominio.com
 Teléfono
 /^\+?\d{7,15}$/ // 7 a 15 dígitos, opcional '+'
 Contraseñas
 /^.{8,}$/ // Mínimo 8 caracteres
 /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/ // Al menos 1 mayúscula, 1 minúscula y 1 número
 /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/ // Contraseña fuerte
 URLs
 /^(https?:\/\/)?[\w.-]+\.[a-z]{2,}$/ // http://ejemplo.com
 Uso en JavaScript
 const regex = /^[a-zA-Z0-9]+$/;
 if (regex.test(input)) {
 console.log(' válido');
 } else {
 console.log(' inválido');
 }
Tips rápidos
 ^ → inicio de la cadena
 $ → fin de la cadena
 + → 1 o más
 * → 0 o más
 {n,m} → entre n y m repeticiones
 \d → dígito (0-9)
 \w → alfanumérico (A-Z a-z 0-9 _)
 \s → espacio