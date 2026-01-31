// Simplified ParallaxBackground without Three.js for testing
const ParallaxBackground = () => {
    return (
        <div className="fixed inset-0 -z-10 bg-[#0a0a0f]">
            {/* Simple gradient background */}
            <div className="absolute inset-0 bg-gradient-to-b from-purple-900/20 via-[#0a0a0f] to-[#0a0a0f]" />
        </div>
    );
};

export default ParallaxBackground;
