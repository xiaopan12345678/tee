tailwind.config = {
        theme: {
            extend: {
                colors: {
                    primary: '#4A90E2',
                    secondary: '#F8FAFC',
                    textColor: '#333333',
                },
                fontFamily: {
                    sans: ['PingFang SC', 'Microsoft YaHei', 'sans-serif'],
                },
            }
        }
    }

// 移动端菜单切换
const menuBtn = document.getElementById('menuBtn');
const mobileMenu = document.getElementById('mobileMenu');  
    menuBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
    // 切换图标
        const icon = menuBtn.querySelector('i');
            if (icon.classList.contains('fa-bars')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });

        // 导航栏激活状态切换
        const navLinks = document.querySelectorAll('nav a');
        const sections = document.querySelectorAll('section');
        
        window.addEventListener('scroll', () => {
            let current = '';
            
            sections.forEach(section => {
                const sectionTop = section.offsetTop;
                const sectionHeight = section.clientHeight;
                if (scrollY >= (sectionTop - 100)) {
                    current = section.getAttribute('id');
                }
            });
            
            navLinks.forEach(link => {
                link.classList.remove('nav-active');
                if (link.getAttribute('href').substring(1) === current) {
                    link.classList.add('nav-active');
                }
            });
        });

        // 平滑滚动
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                
                // 关闭移动端菜单
                if (!mobileMenu.classList.contains('hidden')) {
                    mobileMenu.classList.add('hidden');
                    const icon = menuBtn.querySelector('i');
                    icon.classList.remove('fa-times');
                    icon.classList.add('fa-bars');
                }
                
                document.querySelector(this.getAttribute('href')).scrollIntoView({
                    behavior: 'smooth'
                });
            });
        });

        // 留言表单提交
        const messageForm = document.getElementById('messageForm');
        
        messageForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const name = document.getElementById('name').value;
            const content = document.getElementById('messageContent').value;
            
            if (!name || !content) {
                alert('请填写姓名和留言内容！');
                return;
            }
            
            // 提示成功
            alert('留言提交成功！');
            
            // 清空表单
            messageForm.reset();
        });
