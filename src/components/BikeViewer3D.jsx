import React, { useState, useEffect } from 'react';
import { Box, Typography, Button, Paper, Grid, useTheme } from '@mui/material';
import { RotateCcw, ZoomIn, ZoomOut } from 'lucide-react';
import { bikes } from '../data/bikes';
import PhotoMode from './PhotoMode';

const BikeViewer3D = () => {
    const theme = useTheme();
    const [selectedBike, setSelectedBike] = useState(bikes[0]);
    const [rotation, setRotation] = useState({ x: 0, y: 0, z: 0 });
    const [scale, setScale] = useState(1);
    const [isRotating, setIsRotating] = useState(true);
    const [rotate360, setRotate360] = useState(0);
    const [photoModeOpen, setPhotoModeOpen] = useState(false);

    useEffect(() => {
        if (!isRotating) return;
        const interval = setInterval(() => {
            setRotate360(prev => (prev + 2) % 360);
        }, 30);
        return () => clearInterval(interval);
    }, [isRotating]);

    const handleMouseMove = (e) => {
        if (!isRotating) {
            const rect = e.currentTarget.getBoundingClientRect();
            const x = ((e.clientX - rect.left) / rect.width) * 360;
            setRotate360(x);
        }
    };

    const handleZoomIn = () => setScale(prev => Math.min(prev + 0.2, 2));
    const handleZoomOut = () => setScale(prev => Math.max(prev - 0.2, 0.5));
    const handleReset = () => {
        setRotation({ x: 0, y: 0, z: 0 });
        setScale(1);
        setIsRotating(true);
        setRotate360(0);
    };

    const get3DColor = (bikeId) => {
        const colors = {
            1: '#8B0000', // Jawa - Deep Red
            2: '#FFD700', // Bullet - Gold
            3: '#FF6B35', // Xtream - Orange
        };
        return colors[bikeId] || '#FFD700';
    };

    const get3DShape = (bikeId) => {
        const shapes = {
            1: 'polygon(10% 20%, 90% 20%, 100% 40%, 95% 60%, 90% 75%, 10% 75%, 5% 60%, 0% 40%)',
            2: 'polygon(5% 25%, 95% 25%, 100% 50%, 95% 75%, 5% 75%, 0% 50%)',
            3: 'polygon(15% 20%, 85% 20%, 100% 45%, 90% 70%, 10% 70%, 0% 45%)',
        };
        return shapes[bikeId] || shapes[1];
    };

    return (
        <Box sx={{ p: 4, minHeight: '100vh' }}>
            <Typography variant="h4" sx={{ mb: 4, fontWeight: 700, textAlign: 'center' }}>
                🏍️ 3D Bike Viewer
            </Typography>

            <Grid container spacing={3}>
                {/* 3D Viewer */}
                <Grid size={{ xs: 12, lg: 8 }}>
                    <Paper
                        elevation={0}
                        sx={{
                            p: 3,
                            borderRadius: 2,
                            border: `1px solid ${theme.palette.divider}`,
                            bgcolor: 'background.paper',
                            height: 600,
                            display: 'flex',
                            flexDirection: 'column',
                            justifyContent: 'center',
                            alignItems: 'center',
                            perspective: '1000px',
                            overflow: 'hidden',
                        }}
                    >
                        {/* 3D Bike Model Container */}
                        <Box
                            onMouseEnter={() => setIsRotating(false)}
                            onMouseLeave={() => setIsRotating(true)}
                            onMouseMove={handleMouseMove}
                            sx={{
                                width: '100%',
                                height: '100%',
                                position: 'relative',
                                display: 'flex',
                                flexDirection: 'column',
                                alignItems: 'center',
                                justifyContent: 'center',
                                gap: 2,
                                cursor: isRotating ? 'grab' : 'grabbing',
                            }}
                        >
                            {/* Full Size Bike Image with 360° Rotation */}
                            <Box
                                component="img"
                                src={selectedBike.image}
                                alt={selectedBike.name}
                                sx={{
                                    maxWidth: '90%',
                                    maxHeight: '80%',
                                    objectFit: 'contain',
                                    borderRadius: 2,
                                    boxShadow: `0 20px 60px rgba(0, 0, 0, 0.4)`,
                                    transform: `scale(${scale}) rotateY(${rotate360}deg)`,
                                    transition: isRotating ? 'none' : 'transform 0.1s ease',
                                    filter: 'drop-shadow(0 10px 30px rgba(0,0,0,0.5))',
                                    transformStyle: 'preserve-3d',
                                }}
                            />

                    {/* Bike Name Overlay */}
                    <Box
                        sx={{
                            position: 'absolute',
                            bottom: 20,
                            left: 0,
                            right: 0,
                            textAlign: 'center',
                            bgcolor: 'rgba(0,0,0,0.6)',
                            backdropFilter: 'blur(10px)',
                            py: 1.5,
                            px: 2,
                        }}
                    >
                        <Typography variant="h6" sx={{ fontWeight: 700 }}>
                            {selectedBike.name}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                            {selectedBike.totalKm.toLocaleString()} KM
                        </Typography>
                    </Box>
                            <Button
                                variant="outlined"
                                startIcon={<ZoomIn size={18} />}
                                onClick={handleZoomIn}
                                size="small"
                            >
                                Zoom In
                            </Button>
                            <Button
                                variant="outlined"
                                startIcon={<ZoomOut size={18} />}
                                onClick={handleZoomOut}
                                size="small"
                            >
                                Zoom Out
                            </Button>
                            <Button
                                variant="outlined"
                                startIcon={<RotateCcw size={18} />}
                                onClick={handleReset}
                                size="small"
                            >
                                Reset
                            </Button>
                        </Box>
                    </Paper>
                </Grid>

                {/* Bike Selection */}
                <Grid size={{ xs: 12, lg: 4 }}>
                    <Paper
                        elevation={0}
                        sx={{
                            p: 3,
                            borderRadius: 2,
                            border: `1px solid ${theme.palette.divider}`,
                            bgcolor: 'background.paper',
                            height: 600,
                            overflow: 'auto',
                        }}
                    >
                        <Typography variant="h6" sx={{ mb: 2, fontWeight: 700 }}>
                            Select Bike
                        </Typography>

                        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                            {bikes.map(bike => (
                                <Box
                                    key={bike.id}
                                    onClick={() => setSelectedBike(bike)}
                                    sx={{
                                        p: 2,
                                        borderRadius: 1,
                                        cursor: 'pointer',
                                        border: `2px solid ${selectedBike.id === bike.id ? 'primary.main' : 'divider'}`,
                                        bgcolor: selectedBike.id === bike.id ? 'rgba(239, 68, 68, 0.1)' : 'transparent',
                                        transition: 'all 0.3s ease',
                                        '&:hover': {
                                            borderColor: 'primary.main',
                                            bgcolor: 'rgba(239, 68, 68, 0.05)',
                                        },
                                    }}
                                >
                                    <Box sx={{ display: 'flex', gap: 2 }}>
                                        <Box
                                            component="img"
                                            src={bike.image}
                                            alt={bike.name}
                                            sx={{
                                                width: 80,
                                                height: 60,
                                                borderRadius: 1,
                                                objectFit: 'cover',
                                            }}
                                        />
                                        <Box sx={{ flex: 1 }}>
                                            <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                                                {bike.name}
                                            </Typography>
                                            <Typography variant="caption" color="text.secondary">
                                                {bike.totalKm.toLocaleString()} KM
                                            </Typography>
                                            {bike.status && (
                                                <Typography
                                                    variant="caption"
                                                    sx={{
                                                        display: 'block',
                                                        mt: 0.5,
                                                        color: 'warning.main',
                                                        fontWeight: 600,
                                                    }}
                                                >
                                                    {bike.status}
                                                </Typography>
                                            )}
                                        </Box>
                                    </Box>
                                </Box>
                            ))}
                        </Box>

                        {/* Bike Details */}
                        <Box sx={{ mt: 3, pt: 3, borderTop: `1px solid ${theme.palette.divider}` }}>
                            <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1 }}>
                                Features
                            </Typography>
                            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                                {selectedBike.features.map((feature, idx) => (
                                    <Typography
                                        key={idx}
                                        variant="caption"
                                        sx={{
                                            bgcolor: 'primary.main',
                                            color: 'white',
                                            px: 1,
                                            py: 0.5,
                                            borderRadius: 1,
                                        }}
                                    >
                                        {feature}
                                    </Typography>
                                ))}
                            </Box>
                        </Box>
                    </Paper>
                </Grid>
            </Grid>

            {/* Coming Soon Section */}
            <Box sx={{ mt: 5 }}>
                <Typography variant="h5" sx={{ mb: 3, fontWeight: 700, textAlign: 'center' }}>
                    🚀 Coming Soon Features
                </Typography>
                <Grid container spacing={2}>
                    {[
                        {
                            icon: '🥽',
                            title: 'VR Mode',
                            desc: 'Experience bikes in Virtual Reality',
                        },
                        {
                            icon: '📱',
                            title: 'AR View',
                            desc: 'Augmented Reality bike visualization',
                        },
                        {
                            icon: '📸',
                            title: 'Photo Mode',
                            desc: 'Capture custom bike screenshots',
                        },
                        {
                            icon: '🎨',
                            title: 'Custom Paint',
                            desc: 'Customize bike colors & designs',
                        },
                        {
                            icon: '⚙️',
                            title: 'Parts Viewer',
                            desc: 'Explore bike components in detail',
                        },
                        {
                            icon: '🎬',
                            title: '4K Video',
                            desc: 'Ultra HD bike walkthrough video',
                        },
                    ].map((feature, idx) => (
                        <Grid size={{ xs: 12, sm: 6, md: 4 }} key={idx}>
                            <Paper
                                elevation={0}
                                onClick={() => feature.title === 'Photo Mode' && setPhotoModeOpen(true)}
                                sx={{
                                    p: 2.5,
                                    borderRadius: 2,
                                    border: `1px solid ${theme.palette.divider}`,
                                    bgcolor: 'background.paper',
                                    textAlign: 'center',
                                    transition: 'all 0.3s ease',
                                    cursor: feature.title === 'Photo Mode' ? 'pointer' : 'default',
                                    '&:hover': {
                                        borderColor: 'primary.main',
                                        bgcolor: 'rgba(239, 68, 68, 0.05)',
                                        transform: feature.title === 'Photo Mode' ? 'translateY(-4px)' : 'none',
                                    },
                                }}
                            >
                                <Typography sx={{ fontSize: '2rem', mb: 1 }}>
                                    {feature.icon}
                                </Typography>
                                <Typography variant="h6" sx={{ fontWeight: 600, mb: 0.5 }}>
                                    {feature.title}
                                </Typography>
                                <Typography variant="body2" color="text.secondary">
                                    {feature.desc}
                                </Typography>
                                <Box sx={{ mt: 1.5 }}>
                                    {feature.title === 'Photo Mode' ? (
                                        <Button
                                            variant="contained"
                                            size="small"
                                            onClick={() => setPhotoModeOpen(true)}
                                        >
                                            Try Now
                                        </Button>
                                    ) : (
                                        <Typography
                                            variant="caption"
                                            sx={{
                                                display: 'inline-block',
                                                bgcolor: 'warning.main',
                                                color: 'white',
                                                px: 1.5,
                                                py: 0.5,
                                                borderRadius: 1,
                                                fontWeight: 600,
                                            }}
                                        >
                                            Coming Soon
                                        </Typography>
                                    )}
                                </Box>
                            </Paper>
                        </Grid>
                    ))}

            {/* Photo Mode Dialog */}
            <PhotoMode open={photoModeOpen} onClose={() => setPhotoModeOpen(false)} />
                </Grid>
            </Box>

            <Typography
                variant="caption"
                color="text.secondary"
                sx={{ display: 'block', mt: 4, textAlign: 'center' }}
            >
                💡 Rotate the bike to view from different angles. Use zoom controls to get a closer look!
            </Typography>
        </Box>
    );
};

export default BikeViewer3D;
