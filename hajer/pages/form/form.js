const name_inp = window.document.querySelector(".name_inp");
const email_inp = window.document.querySelector(".email_inp");
const phone_inp = window.document.querySelector(".phone_inp");
const fil_inp = window.document.querySelector(".fil_inp");
const prod_inp = window.document.querySelector(".prod_inp");
const submit = window.document.querySelector(".submit");
const product_name = window.document.querySelector(".product_name")
const estimated_time = window.document.querySelector(".estimated_time")
const nozzel = window.document.querySelector(".nozzel")
const colors = window.document.querySelector(".colors")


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

  const data = await res.json();
  console.log(data);
  return data;
}

let product_id;

async function create_product_options() {
  const products = await getData("product");

  products.forEach((product) => {

    const div = document.createElement("div");
    div.setAttribute("class", "img_item");
    div.dataset.product_id = product.product_id;

    const img = document.createElement("img");
    img.src = product.product_img

    div.appendChild(img);

    div.addEventListener("click", () => {
      product_name.innerHTML = product.product_name;
      estimated_time.innerHTML = `Estimated print time: ${product.estimated_print_time} hours`;
      product_id = product.product_id
    })


    prod_inp.appendChild(div)



  });
}

create_product_options()

async function create_select_options() {
  const filaments = await getData("filament");

  filaments.forEach((filament) => {

    const div = document.createElement("option");
    div.value = filament.filament_id;
    div.innerHTML = filament.material_type;

    fil_inp.appendChild(div)

  });
}

create_select_options()


const supabasee = supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
// function to edit database to write inside it the first one was to read only (i go inside data bsse)
async function addUser() {

  const { data, error } = await supabasee.from("customer").insert([
    {
      customer_name: name_inp.value,
      phone_number: phone_inp.value,
      email: email_inp.value,
    },
  ]).select();

  if (error) {
    console.error("Error inserting data:", error);
  } else {
    console.log("Data added successfully:", data);
    return data;
  }
}
// related to connector 

// --------------
async function addData(user) {

  const params = new URLSearchParams(window.location.search);
  const id = params.get("id");

  const { data, error } = await supabasee.from("print_job").insert([
    {
      customer_id: user[0].customer_id,
      printer_id: id,
      product_id: product_id,
      filament_id: fil_inp.value,
      nozzel: nozzel.value,
      filament_color: colors.value,
      job_status: "Accepted",
    },
  ]).select();

  if (error) {
    console.error("Error inserting data:", error);
  } else {
    console.log("Data added successfully:", data);
  }

  return data;
}





submit.addEventListener("click", async () => {

  if (name_inp.value === "" || email_inp.value === "" || phone_inp.value === "" || product_name.innerHTML === "" || nozzel.value === "") {

    alert("please fill all the fields")

  } else {
    const user = await addUser();
    const inserted_data = await addData(user);
    window.location.href = `../schedule/schedule.html?id=${inserted_data[0].printer_id}&job_id=${inserted_data[0].job_id}`

  }


});