
function renderCategoryCards(){const el=document.getElementById('categoryCards');if(!el)return;el.innerHTML=CATEGORIES.map(cat=>{const count=getIndicatorsByCategory(cat.id).length;return `<a class="card category-card" href="${cat.file}"><div class="cat-num">${cat.icon}</div><h3>${cat.title}</h3><p>${cat.short}</p><div class="meta">${count} indicators →</div></a>`}).join('')}
function renderHomeCounts(){const totalEl=document.getElementById('totalIndicators');const categoryEl=document.getElementById('totalCategories');if(totalEl)totalEl.textContent=INDICATORS.length;if(categoryEl)categoryEl.textContent=CATEGORIES.length}
renderCategoryCards();renderHomeCounts();
