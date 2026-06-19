const SUPABASE_URL = "https://wzkmqavhxfijusminxek.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_HYTliYjP7bA4o194F9NAXw_lMil4UEi";
const del = document.querySelectorAll(".del");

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


async function deleteSchedule(id) {
  const { data, error } = await supabasee.from("schedule").delete().eq("schedule_id", id);
  location.reload();
}

async function showSchedules() {
  const list = window.document.querySelector(".list");
  const loading = window.document.querySelector(".loading");

  const data = await getData("schedule");

  loading.style.display = "none";

  data.forEach((item) => {
    list.innerHTML += `
          <div class="card">

            <div class="row">
              <span class="label">Schedule ID</span>
              <span>${item.schedule_id}</span>
            </div>

            <div class="row">
              <span class="label">Job ID</span>
              <span>${item.job_id}</span>
            </div>

            <div class="row">
              <span class="label">Printer ID</span>
              <span>${item.printer_id}</span>
            </div>

            <div class="row">
              <span class="label">Date</span>
              <span>${item.schedule_date}</span>
            </div>

            <button class="del" onclick="deleteSchedule(${item.schedule_id})">Delete</button>
          </div>
        `;
  });
}

showSchedules();
