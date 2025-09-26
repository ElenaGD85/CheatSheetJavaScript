let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

function guardar() {
  localStorage.setItem("usuarios", JSON.stringify(usuarios));
}

function render() {
  const lista = document.getElementById("lista");
  lista.innerHTML = "";
  usuarios.forEach((u, i) => {
    const li = document.createElement("li");
    li.textContent = `${u.nombre} (${u.edad} años)`;

    const btnEditar = document.createElement("button");
    btnEditar.textContent = "Editar";
    btnEditar.onclick = () => editar(i);

    const btnEliminar = document.createElement("button");
    btnEliminar.textContent = "Eliminar";
    btnEliminar.onclick = () => eliminar(i);

    li.append(" ", btnEditar, " ", btnEliminar);
    lista.appendChild(li);
  });
}

function crear() {
  const nombre = document.getElementById("nombre").value;
  const edad = parseInt(document.getElementById("edad").value);
  usuarios.push({ nombre, edad });
  guardar();
  render();
}

function editar(i) {
  const nuevoNombre = prompt("Nuevo nombre:", usuarios[i].nombre);
  const nuevaEdad = prompt("Nueva edad:", usuarios[i].edad);
  usuarios[i] = { nombre: nuevoNombre, edad: parseInt(nuevaEdad) };
  guardar();
  render();
}

function eliminar(i) {
  usuarios.splice(i, 1);
  guardar();
  render();
}

// Render inicial
render();
