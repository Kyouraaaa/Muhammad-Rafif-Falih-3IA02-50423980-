let categories = load("categories");

const categoryList = document.getElementById("categoryList");
const categorySelect = document.getElementById("categorySelect");
const editCategory = document.getElementById("editCategory");

function renderCategories() {
  categoryList.innerHTML = "";
  categorySelect.innerHTML = "";
  editCategory.innerHTML = "";

  categories.forEach(c => {
    categoryList.innerHTML += `
      <li class="category-item" onclick="toggleCategorySelect(event, ${c.id})" data-id="${c.id}" style="--cat-color:${c.color};">
        <div class="category-left">
          <div class="category-pill" style="background:${c.color}">${c.name}</div>
        </div>
        <button class="category-delete" onclick="event.stopPropagation(); deleteCategory(${c.id})">✖</button>
      </li>
    `;

    [categorySelect, editCategory].forEach(sel => {
      sel.innerHTML += `<option value="${c.id}">${c.name}</option>`;
    });
  });

  save("categories", categories);
}

document.getElementById("addCategory").onclick = () => {
  const name = newCategoryName.value && newCategoryName.value.trim();
  if (!name) return;
  categories.push({
    id: uid(),
    name,
    color: newCategoryColor.value
  });
  newCategoryName.value = "";
  renderCategories();
};

function deleteCategory(id) {
  categories = categories.filter(c => c.id !== id);
  renderCategories();
}

// Toggle visual selection. Only one selected at a time.
window.toggleCategorySelect = function (e, id) {
  const li = e.currentTarget || (e.target && e.target.closest && e.target.closest('li'));
  if (!li) return;
  // clear other selections
  document.querySelectorAll('#categoryList .category-item.selected').forEach(el => el.classList.remove('selected'));
  li.classList.toggle('selected');
};

renderCategories();
