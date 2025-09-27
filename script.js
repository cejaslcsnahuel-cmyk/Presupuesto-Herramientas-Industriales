document.getElementById('descargarPDF').addEventListener('click', function() {
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF();

  let cliente = document.getElementById('cliente').value || "Sin especificar";
  let productos = document.querySelectorAll('.producto');
  let rows = [];
  let total = 0;

  productos.forEach(prod => {
    const nombre = prod.querySelector('.productoSelect').value;
    const cantidad = parseInt(prod.querySelector('.cantidad').value) || 0;
    const precio = parseFloat(prod.querySelector('.precio').value) || 0;
    if (nombre && cantidad > 0 && precio >= 0) {
      const subtotal = cantidad * precio;
      total += subtotal;
      rows.push([nombre, cantidad, `$${precio.toFixed(2)}`, `$${subtotal.toFixed(2)}`]);
    }
  });

  doc.setFontSize(18);
  doc.setTextColor(245, 124, 0);
  doc.text("Presupuesto", 14, 18);

  doc.setFontSize(12);
  doc.setTextColor(44, 62, 80);
  doc.text(`Cliente: ${cliente}`, 14, 28);

  if (rows.length > 0) {
    doc.autoTable({
      head: [['Producto', 'Cantidad', 'Precio Unitario', 'Subtotal']],
      body: rows,
      startY: 36,
      headStyles: { fillColor: [255, 224, 130], textColor: 44, fontStyle: 'bold' },
      bodyStyles: { fillColor: [255, 251, 231] },
      styles: { fontSize: 11, cellPadding: 3 },
      theme: 'grid'
    });
    let finalY = doc.lastAutoTable.finalY || 36;
    doc.setFontSize(13);
    doc.setTextColor(178, 106, 0);
    doc.text(`Total: $${total.toFixed(2)}`, 14, finalY + 12);
  } else {
    doc.setTextColor(200, 0, 0);
    doc.text("No hay productos cargados.", 14, 40);
  }

  doc.save("presupuesto.pdf");
});

document.getElementById('agregar').addEventListener('click', function(e) {
  e.preventDefault();
  const productosDiv = document.getElementById('productos');
  const productoOriginal = productosDiv.querySelector('.producto');
  const nuevoProducto = productoOriginal.cloneNode(true);

  // Limpiar los valores de los inputs del nuevo producto
  nuevoProducto.querySelector('.productoSelect').value = "";
  nuevoProducto.querySelector('.cantidad').value = "";
  nuevoProducto.querySelector('.precio').value = "";

  productosDiv.appendChild(nuevoProducto);
});

document.getElementById('calcular').addEventListener('click', function(e) {
  e.preventDefault();
  let total = 0;
  let detalle = "";
  const productos = document.querySelectorAll('.producto');
  productos.forEach((prod, i) => {
    const nombre = prod.querySelector('.productoSelect').value;
    const cantidad = parseInt(prod.querySelector('.cantidad').value) || 0;
    const precio = parseFloat(prod.querySelector('.precio').value) || 0;
    if (nombre && cantidad > 0 && precio >= 0) {
      const subtotal = cantidad * precio;
      total += subtotal;
      detalle += `${nombre} x${cantidad} = $${subtotal.toFixed(2)}\n`;
    }
  });

  if (total > 0) {
    document.getElementById('resultado').innerText =
      `Detalle:\n${detalle}\nTotal: $${total.toFixed(2)}`;
  } else {
    document.getElementById('resultado').innerText =
      "Por favor, complete los datos de al menos un producto.";
  }
});