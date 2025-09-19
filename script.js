const tables = Array.from({ length: 12 }, (_, i) => ({
  number: i + 1,
  reservations: [] // cada reserva tendrá { name, date, time }
}));

document.addEventListener("DOMContentLoaded", () => {
  renderTables();
  document.getElementById("reserveButton").addEventListener("click", reserveTableFromForm);
  document.getElementById("reportButton").addEventListener("click", generateReport);
});

function renderTables() {
  const availableDiv = document.getElementById("availableTables");
  const occupiedDiv = document.getElementById("occupiedTables");

  availableDiv.innerHTML = "";
  occupiedDiv.innerHTML = "";

  tables.forEach((table) => {
    const tableDiv = document.createElement("div");
    tableDiv.className = "table";
    tableDiv.innerHTML = `
      <img src="restaurante.jpg" alt="Mesa ${table.number}">
      <div class="table-name">Mesa ${table.number}</div>
    `;

    // Lista de reservas
    const reservationList = document.createElement("div");
    reservationList.className = "reservation-list";
    if (table.reservations.length > 0) {
      const ul = document.createElement("ul");
      table.reservations.forEach(r => {
        const li = document.createElement("li");
        li.textContent = `${r.name} - ${r.date} ${r.time}`;
        ul.appendChild(li);
      });
      reservationList.appendChild(ul);
    } else {
      reservationList.innerHTML = "<em>Sin reservas</em>";
    }

    tableDiv.appendChild(reservationList);

    // Botón para agregar reservas
    const button = document.createElement("button");
    button.className = "button";
    button.textContent = "Reservar";
    button.onclick = () => {
      let name = prompt("Ingrese su nombre:");
      let date = prompt("Ingrese la fecha (YYYY-MM-DD):");
      let time = prompt("Ingrese la hora (ej: 13:00):");

      if (name && date && time) {
        reserveTableByNumber(table.number, name, date, time);
      }
    };

    tableDiv.appendChild(button);

    (table.reservations.length > 0 ? occupiedDiv : availableDiv).appendChild(tableDiv);
  });
}

function reserveTableFromForm() {
  const customerName = document.getElementById("customerName").value.trim();
  const tableNumber = parseInt(document.getElementById("tableNumber").value);
  const date = document.getElementById("reservationDate").value.trim();
  const time = document.getElementById("reservationTime").value.trim();

  if (!customerName || !date || !time || isNaN(tableNumber) || tableNumber < 1 || tableNumber > tables.length) {
    alert("⚠️ Ingrese un nombre, fecha, hora y número de mesa válidos.");
    return;
  }

  reserveTableByNumber(tableNumber, customerName, date, time);

  document.getElementById("customerName").value = "";
  document.getElementById("tableNumber").value = "";
  document.getElementById("reservationDate").value = "";
  document.getElementById("reservationTime").value = "";
}

function reserveTableByNumber(tableNumber, customerName, date, time) {
  const table = tables.find((t) => t.number === tableNumber);

  if (table) {
    // Verificar si ya hay reserva en la misma fecha + hora
    const exists = table.reservations.some(r => r.date === date && r.time === time);
    if (exists) {
      alert("❌ Esa mesa ya está reservada en esa fecha y hora.");
      return;
    }

    table.reservations.push({ name: customerName, date, time });
    renderTables();
  } else {
    alert("❌ La mesa no existe.");
  }
}

function releaseTable(tableNumber, date, time) {
  const table = tables.find((t) => t.number === tableNumber);

  if (table) {
    table.reservations = table.reservations.filter(r => !(r.date === date && r.time === time));
    renderTables();
  }
}

function generateReport() {
  let report = "📋 Reporte de Reservas:\n\n";
  let hasReservations = false;

  tables.forEach((t) => {
    if (t.reservations.length > 0) {
      hasReservations = true;
      report += `Mesa ${t.number}:\n`;
      t.reservations.forEach(r => {
        report += `   - ${r.name} → ${r.date} ${r.time}\n`;
      });
      report += "\n";
    }
  });

  if (!hasReservations) {
    alert("📋 No hay mesas reservadas.");
  } else {
    alert(report);
  }
}


  


  


  

































