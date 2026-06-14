// Wedding invitation interactive features

// Add any interactive features here
document.addEventListener('DOMContentLoaded', function() {
    console.log('Wedding invitation loaded!');
    
    // Optional: Add click animations
    const invitation = document.querySelector('.invitation');
    if (invitation) {
        invitation.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.02)';
            this.style.transition = 'transform 0.3s ease';
        });
        
        invitation.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
    }
});