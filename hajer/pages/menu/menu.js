const sec_1 = window.document.querySelector(".sec_1");



const SUPABASE_URL = "https://wzkmqavhxfijusminxek.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_HYTliYjP7bA4o194F9NAXw_lMil4UEi";

async function getData(name) {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/${name}`, {
    method: "GET",
    headers: {
      apikey: SUPABASE_ANON_KEY,
      Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
    },
  });
  // connector of supabase

  const data = await res.json();
  console.log(data);
  return data;
}

async function create_options() {

  const printers = await getData("printer");

  printers.forEach((printer) => {
    const link = document.createElement("a");
    link.setAttribute("class", "link");
    link.setAttribute("data-id", printer.printer_id);

    const image = document.createElement("img");
    image.setAttribute("src", printer.printer_img);
    link.appendChild(image);

    link.addEventListener("click", () => {
      const id = link.getAttribute("data-id");
      window.location.href = "../form/form.html?id=" + id;
    });
    sec_1.appendChild(link);
  });
}

create_options()