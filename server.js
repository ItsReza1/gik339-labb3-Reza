/** Labb 3 - Startkod **/

/* ********************************************************* */
/* *** Uppsättning av variabler och hjälpfunktioner. *** */

/* Läs, men förändra inte nedanstående funktioner.
 * Uppgifter kan bero på dem och du behöver veta vad uppgifterna refererar till.
 * Ändra inget i koden förrän du ser texten "Uppsättning färdig" i kommentarerna.
 */

const PORT = process.env.PORT || 3000;

// Hjälpare för id-generering (använd den i Uppgift 3)
function nextId() {
  const n = tasks.length + 1;
  return String(n).padStart(3, "0");
}

//Fördefinierad array som simulerar lagring av uppgifter
const tasks = []; // ändra inte namnet på denna variabel

/* *** Uppsättning färdig *** */

/* ********************************************************* */
/* *** Labb 3 start *** */

/* **  Uppgift 0:
 * I terminalen, kör npm install för att installera allt som krävs för att utföra och testa labben.
 ** */

/* ** Uppgift 1:
 * Importera express-modulen, skapa och starta servern.
 * Servern ska köras på porten lagrad i den *befintliga* variabeln PORT
 * Konfigurera servern så att den kan ta emot data i JSON-format.
 * Skriv din kod här nedanför: ** */

const express = require("express");

const app = express();

// Gör så att servern kan ta emot och läsa data i JSON-format

app.use(express.json());

/* ** Uppgift 2:
 * Skapa endpointen GET /tasks.
 * Svaret ska bestå av hela tasks-arrayen, dvs. *alla* tasks.
 *
 * Skriv din kod här nedanför: ** */

app.get("/tasks", (req, res) => {
  res.json(tasks);
});

/* ** Uppgift 3:
 * Skapa endpointen POST /tasks. Den ska simulera att en ny uppgift (task) skapas,
 * genom att lägga till den i tasks-arrayen.
 * En task ska ha:
 *  - id: unikt, genereras med hjälpfunktionen nextId()
 *  - title: skickas av användaren, obligatorisk
 *  - dueDate: skickas av användaren
 *  - done: om uppgiften är klar eller inte (en nyskapad uppgift är inte klar)
 * Om indata är ofullständig (t.ex. title saknas) ska servern svara med en lämplig felkod.
 * Annars ska servern svara med den skapade uppgiften och en statuskod som visar att något har skapats.
 *
 * Skriv din kod här nedanför: ** */

app.post("/tasks", (req, res) => {
  const { title, dueDate } = req.body;

  // Validera att obligatoriskt fält (title) finns och inte är tomt
  if (!title || typeof title !== "string" || title.trim() === "") {
    return res.status(422).json({ error: "title är obligatorisk" });
  }

  // Skapa ny task med unikt id från nextId() och done: false
  const newTask = {
    id: nextId(),
    title: title.trim(),
    dueDate: dueDate ?? null,
    done: false,
  };

  // Lägg till i tasks-arrayen och svara med 201 Created
  tasks.push(newTask);
  return res.status(201).json(newTask);
});

/* ** Uppgift 4:
 * Skapa en GET-endpoint för att hämta *en* task.
 * Id för önskad task ska tas emot som en url-parameter.
 * Servern ska svara med den task som hittas, eller med en lämplig felkod om ingen task med det id:t finns.
 *
 * Skriv din kod här nedanför: ** */

// uppgift 4
app.get("/tasks/:id", (req, res) => {
  const { id } = req.params;

  const task = tasks.find((t) => String(t.id) === id);

  if (!task) {
    return res.status(404).json({ error: "Task hittades inte" });
  }

  return res.json(task);
});

app.listen(PORT, () => {
  console.log(`Servern kör på port ${PORT}`);
});
