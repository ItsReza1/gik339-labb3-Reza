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
  return String(n).padStart(3, '0');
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
 *
 * Skriv din kod här nedanför: ** */

/* ** Uppgift 2:
 * Skapa en GET-route till endpointen tasks.
 * Svaret ska bestå av hela tasks-arrayen, dvs. *alla* tasks.
 *
 * Skriv din kod här nedanför: ** */

/* ** Uppgift 3:
 * Skapa en POST-route till endpointen tasks som lägger till nya uppgifter.
 * En uppgift (task) ska ha ett unikt numeriskt ID (formatet XXX, se hjälpfunktionen nextId()), titel och förfallodatum (dueDate) från användaren, samt status om den är klar eller inte. Ny task ska lagras i arrayen och svaret ska bestå av nyligen skapad task.
 * Skriv din kod här nedanför: ** */

/* ** Uppgift 4:
 * Skapa en GET-route till endpointen tasks som skickar tillbaka *en* task.
 * Id för önskad task ska tas emot i en url-parameter
 * Servern ska svara med den task som hittas eller 404 om ingen task med det id:t finns.
 * 
 Skriv din kod här nedanför: ** */
