const menutToggle = document.querySelector(".menu-toggle");
const navLink = document.querySelector(".nav-link");

menutToggle.addEventListener('click', () => {
    if (!navLink.classList.contains('active')) {
        navLink.classList.add('active');
    } else if (navLink.classList.contains('active')) {
        navLink.classList.remove('active');
    }

})

document.querySelectorAll('a[href^= " # "]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault()
        const target = document.querySelector(this.getAttribute('href'))
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'

            });
        }
        navLink.classList.remove('active');

    })


})

const filterBtn = document.querySelectorAll(".filter-btn");
const portfolioItems = document.querySelector(".portfolio-item");


filterBtn.forEach(button => {
    filterBtn.addEventListener('click', () => {
        const filter = button.getAttribute('data-filter');

        filterBtn.forEach(btn => btn.classList.remove('active'))
        button.classList.add('active')

        portfolioItems.forEach(item => {
            const category = item.getAttribute('data-category')
            if (filter === 'all' || category === filter) {
                item.style.display = 'block'
                item.style.animation = 'fadeInUp 0.5s ease'
            } else {
                item.style.display = "none"
            }
        })
    })

})

const bookingForm = document.querySelector(".booking");

bookingForm.addEventListener('submit', (e) => {
    e.preventDefault()

    const formData = new FormData(bookingForm)
    const data = Object.fromEntries(formData.entries)

    if (!data.name || !data.email || !data['event-type']) {

        alert('please fill in all required fields')
        return
    }

    alert('Thank you!');
    
})

const observer = new IntersectionObserver((entries))