function loadBooks(category) {
    document.getElementById("categories").style.display = "none";
    document.getElementById("books-section").style.display = "block";
    document.getElementById("category-title").textContent = `${category} Books Collection`;
  
    const container = document.getElementById("books-container");
  
    // Spinner بدل Loading
    container.innerHTML = `
      <div class="spinner">
        <i class="fas fa-spinner fa-spin"></i>
        <p>Loading books...</p>
      </div>
    `;
  
    fetch(`https://openlibrary.org/search.json?q=${category}`)
      .then(res => res.json())
      .then(data => {
        container.innerHTML = "";
        if (data.docs.length === 0) {
          container.innerHTML = "<p>No books found.</p>";
          return;
        }
  
        data.docs.slice(0, 10).forEach(book => {
          const coverId = book.cover_i 
            ? `https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg` 
            : "https://via.placeholder.com/100x140?text=No+Cover";
  
          const div = document.createElement("div");
          div.className = "book-card";
          div.innerHTML = `
            <img src="${coverId}" alt="Book">
            <h3>${book.title}</h3>
            <p>Author: ${book.author_name ? book.author_name[0] : "Unknown"}</p>
            <p>Year: ${book.first_publish_year || "N/A"}</p>
            
          `;
          container.appendChild(div);
        });
      })
      .catch(err => {
        container.innerHTML = "<p>Error loading books.</p>";
        console.error(err);
      });
  }
  
  function goBack() {
    document.getElementById("categories").style.display = "block";
    document.getElementById("books-section").style.display = "none";
  }
  