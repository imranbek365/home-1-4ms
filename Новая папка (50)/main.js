 // Загружаем список товаров
    fetch('https://fakestoreapi.com/products')
      .then(res => res.json())
      .then(data => {
        const container = document.getElementById('products');

        data.forEach(product => {
          // создаём элемент
          const item = document.createElement('div');
          item.innerHTML = `
            <h3>${product.title}</h3>
            <button onclick="getDetails(${product.id})">Подробнее</button>
            <div id="details-${product.id}"></div>
            <hr>
          `;
          container.appendChild(item);
        });
      });

    // Функция для загрузки деталей продукта
    function getDetails(id) {
      fetch(`https://fakestoreapi.com/products/${id}`)
        .then(res => res.json())
        .then(product => {
          const detailsDiv = document.getElementById(`details-${id}`);
          detailsDiv.innerHTML = `
            <p><b>Цена:</b> ${product.price}$</p>
            <p><b>Описание:</b> ${product.description}</p>
          `;
        });
    }