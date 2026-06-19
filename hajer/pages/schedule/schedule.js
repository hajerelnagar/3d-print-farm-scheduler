const date = document.querySelector(".date");
const submit = document.querySelector(".submit");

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

const supabasee = supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

async function addSchedule() {
  const params = new URLSearchParams(window.location.search);
  const id = params.get("id");
  const job_id = params.get("job_id");

  const { data, error } = await supabasee.from("schedule").insert([
    {
      job_id: job_id,
      schedule_date: date.value,
      printer_id: id,
    },
  ])
    .select();

  if (error) {
    console.error("Error inserting data:", error);
  } else {
    console.log("Data added successfully:", data);
    return data;
  }
}

async function check_date() {
  const data = await getData("schedule");
  let date_empty = true;

  data.forEach((element) => {
    if (element.schedule_date === date.value) {
      date_empty = false;
      alert("this date has been booked");
    }
  });

  if (date_empty) {
    await addSchedule();
    window.location.href = "../sucess/sucess.html";
  }
}

submit.addEventListener("click", check_date);
