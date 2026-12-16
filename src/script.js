import data from "../data.json" with { type: "json" };

const cardWrapper = document.getElementById("card-wrapper");
const allBtn = document.querySelector(".all");
const activeBtn = document.querySelector(".active");
const inActiveBtn = document.querySelector(".inactive");
const toggleBtn = document.querySelector(".toggle-icon");
const html = document.documentElement;

let tab = "all";

const updateFilterButtons = () => {
  [allBtn, activeBtn, inActiveBtn].forEach((button) => {
    const selected = button.dataset.tab === tab;
    button.classList.toggle("bg-redd-500", selected);
    button.classList.toggle("text-white", selected);
    button.classList.toggle("bg-white", !selected);
    button.classList.toggle("text-black", !selected);
  });
};

const renderCard = (data) => {
  cardWrapper.innerHTML = data
    .map((item) => {
      return `<div class="flex flex-col border dark:border-neutrall-300 bg-white dark:bg-neutrall-800 dark:text-white p-3 rounded-xl">
          <div class="flex space-x-3">
            <img src=${item.logo} alt="logo" />
            <div class="flex flex-col">
              <h3 class="text-sm sm:text-base md:text-lg font-semibold">
                ${item.name}
              </h3>
              <p class="text-sm sm:text-base font-light">
                ${item.description}
              </p>
            </div>
          </div>
          <div class="mt-auto pt-5 flex items-center justify-between">
            <button class="border px-3 py-1 rounded-3xl remove hover:bg-redd-500 hover:text-neutrall-0" data-name="${
              item.name
            }">Remove</button>

            <label
             class="cursor-pointer w-10 h-5 border rounded-3xl flex items-center justify-center relative bg-neutrall-300/50 hover:bg-redd-400 has-[:checked]:bg-red-600"
              >
              <input type="checkbox" name="toggle" class="sr-only peer toggle accent-pink-800" data-toggle="${
                item.name
              }" ${item.isActive ? "checked" : ""} />
              <span
                class="absolute left-[1px] w-4 h-4 rounded-full bg-neutrall-0 peer-checked:translate-x-full peer-checked:bg-neutrall-0 peer-checked:left-1 transition-all duration-300 ease-in-out"
              ></span
            ></label>
          </div>
        </div> `;
    })
    .join("");
};

// Initial render
renderCard(data);
updateFilterButtons();

allBtn.addEventListener("click", () => {
  tab = "all";
  updateFilterButtons();
  renderCard(data);
});

activeBtn.addEventListener("click", () => {
  tab = "active";
  updateFilterButtons();
  renderCard(data.filter((item) => item.isActive));
});

inActiveBtn.addEventListener("click", () => {
  tab = "inactive";
  updateFilterButtons();
  renderCard(data.filter((item) => !item.isActive));
});

cardWrapper.addEventListener("click", (e) => {
  if (!e.target.classList.contains("remove")) return;
  const name = e.target.dataset.name;
  const updated = data.filter((item) => item.name !== name);

  data.length = 0;
  data.push(...updated);

  preserveTab();
});

cardWrapper.addEventListener("change", (e) => {
  if (!e.target.classList.contains("toggle")) return;

  const item = e.target.dataset.toggle;
  let checked = e.target.checked;
  const updated = data.find((i) => i.name === item);

  updated.isActive = checked;

  preserveTab();
});

const preserveTab = () => {
  switch (tab) {
    case "all":
      renderCard(data);
      break;

    case "active":
      renderCard(data.filter((item) => item.isActive));
      break;

    case "inactive":
      renderCard(data.filter((item) => !item.isActive));
      break;

    default:
      renderCard(data);
  }
};

if (localStorage.theme === "dark") {
  html.classList.add("dark");
}

toggleBtn.addEventListener("click", () => {
  html.classList.toggle("dark");
  if (html.classList.contains("dark")) {
    localStorage.setItem("theme", "dark");
  } else {
    localStorage.setItem("theme", "light");
  }
});
