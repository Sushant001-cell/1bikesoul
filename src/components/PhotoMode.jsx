import React, { useState, useRef } from 'react';
import { Box, Typography, Button, Paper, Grid, useTheme, Dialog, IconButton, Tooltip } from '@mui/material';
import { Download, X, Share2 } from 'lucide-react';
import { bikes } from '../data/bikes';

const PhotoMode = ({ open, onClose }) => {
    const theme = useTheme();
    const [selectedBike, setSelectedBike] = useState(bikes[0]);
    const [filters, setFilters] = useState({
        brightness: 100,
        contrast: 100,
        saturation: 100,
    });
    const imageRef = useRef();

    const applyFilters = () => {
        const filterString = `brightness(${filters.brightness}%) contrast(${filters.contrast}%) saturate(${filters.saturation}%)`;
        if (imageRef.current) {
            imageRef.current.style.filter = filterString;
        }
    };

    React.useEffect(() => {
        applyFilters();
    }, [filters]);

    const handleDownload = async () => {
        const canvas = document.createElement('canvas');
        const img = new Image();
        img.crossOrigin = 'anonymous';
        img.onload = () => {
            canvas.width = img.width;
            canvas.height = img.height;
            const ctx = canvas.getContext('2d');
            ctx.filter = `brightness(${filters.brightness}%) contrast(${filters.contrast}%) saturate(${filters.saturation}%)`;
            ctx.drawImage(img, 0, 0);
            const link = document.createElement('a');
            link.href = canvas.toDataURL('image/png');
            link.download = `${selectedBike.name}-photo.png`;
            link.click();
        };
        img.src = selectedBike.image;
    };

    const resetFilters = () => {
        setFilters({
            brightness: 100,
            contrast: 100,
            saturation: 100,
        });
    };

    return (
        <Dialog
            open={open}
            onClose={onClose}
            maxWidth="lg"
            fullWidth
            PaperProps={{
                sx: {
                    bgcolor: 'background.paper',
                    backgroundImage: 'none',
                },
            }}
        >
            <Box sx={{ p: 3 }}>
                {/* Header */}
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                    <Typography variant="h5" sx={{ fontWeight: 700 }}>
                        📸 Photo Mode - Capture Your Bike
                    </Typography>
                    <IconButton onClick={onClose} size="small">
                        <X size={20} />
                    </IconButton>
                </Box>

                <Grid container spacing={3}>
                    {/* Photo Preview */}
                    <Grid size={{ xs: 12, md: 8 }}>
                        <Paper
                            elevation={0}
                            sx={{
                                p: 2,
                                borderRadius: 2,
                                border: `1px solid ${theme.palette.divider}`,
                                bgcolor: '#000',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                minHeight: 500,
                                overflow: 'auto',
                            }}
                        >
                            <Box
                                ref={imageRef}
                                component="img"
                                src={selectedBike.image}
                                alt={selectedBike.name}
                                sx={{
                                    maxWidth: '100%',
                                    maxHeight: '100%',
                                    objectFit: 'contain',
                                    transition: 'filter 0.3s ease',
                                }}
                            />
                        </Paper>

                        {/* Filter Controls */}
                        <Paper
                            elevation={0}
                            sx={{
                                mt: 2,
                                p: 2,
                                borderRadius: 2,
                                border: `1px solid ${theme.palette.divider}`,
                                bgcolor: 'background.paper',
                            }}
                        >
                            <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 2 }}>
                                ⚙️ Photo Filters
                            </Typography>

                            {/* Brightness Slider */}
                            <Box sx={{ mb: 2 }}>
                                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                                    <Typography variant="caption">Brightness</Typography>
                                    <Typography variant="caption">{filters.brightness}%</Typography>
                                </Box>
                                <input
                                    type="range"
                                    min="50"
                                    max="150"
                                    value={filters.brightness}
                                    onChange={(e) =>
                                        setFilters({ ...filters, brightness: Number(e.target.value) })
                                    }
                                    style={{ width: '100%', cursor: 'pointer' }}
                                />
                            </Box>

                            {/* Contrast Slider */}
                            <Box sx={{ mb: 2 }}>
                                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                                    <Typography variant="caption">Contrast</Typography>
                                    <Typography variant="caption">{filters.contrast}%</Typography>
                                </Box>
                                <input
                                    type="range"
                                    min="50"
                                    max="150"
                                    value={filters.contrast}
                                    onChange={(e) =>
                                        setFilters({ ...filters, contrast: Number(e.target.value) })
                                    }
                                    style={{ width: '100%', cursor: 'pointer' }}
                                />
                            </Box>

                            {/* Saturation Slider */}
                            <Box sx={{ mb: 2 }}>
                                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                                    <Typography variant="caption">Saturation</Typography>
                                    <Typography variant="caption">{filters.saturation}%</Typography>
                                </Box>
                                <input
                                    type="range"
                                    min="0"
                                    max="200"
                                    value={filters.saturation}
                                    onChange={(e) =>
                                        setFilters({ ...filters, saturation: Number(e.target.value) })
                                    }
                                    style={{ width: '100%', cursor: 'pointer' }}
                                />
                            </Box>

                            <Button
                                variant="outlined"
                                fullWidth
                                onClick={resetFilters}
                                sx={{ mt: 2 }}
                            >
                                Reset Filters
                            </Button>
                        </Paper>
                    </Grid>

                    {/* Bike Selection & Actions */}
                    <Grid size={{ xs: 12, md: 4 }}>
                        <Paper
                            elevation={0}
                            sx={{
                                p: 2,
                                borderRadius: 2,
                                border: `1px solid ${theme.palette.divider}`,
                                bgcolor: 'background.paper',
                            }}
                        >
                            <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 2 }}>
                                Select Bike
                            </Typography>

                            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1, mb: 3 }}>
                                {bikes.map(bike => (
                                    <Button
                                        key={bike.id}
                                        variant={selectedBike.id === bike.id ? 'contained' : 'outlined'}
                                        onClick={() => setSelectedBike(bike)}
                                        sx={{ justifyContent: 'flex-start', textAlign: 'left' }}
                                    >
                                        <Box>
                                            <Typography variant="body2" sx={{ fontWeight: 600 }}>
                                                {bike.name}
                                            </Typography>
                                            <Typography variant="caption" color="text.secondary">
                                                {bike.totalKm.toLocaleString()} KM
                                            </Typography>
                                        </Box>
                                    </Button>
                                ))}
                            </Box>

                            {/* Action Buttons */}
                            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                                <Tooltip title="Download photo with current filters">
                                    <Button
                                        variant="contained"
                                        fullWidth
                                        startIcon={<Download size={18} />}
                                        onClick={handleDownload}
                                    >
                                        Download
                                    </Button>
                                </Tooltip>
                                <Tooltip title="Share photo (Coming Soon)">
                                    <Button
                                        variant="outlined"
                                        fullWidth
                                        startIcon={<Share2 size={18} />}
                                        disabled
                                    >
                                        Share
                                    </Button>
                                </Tooltip>
                            </Box>

                            {/* Bike Info */}
                            <Box sx={{ mt: 3, pt: 2, borderTop: `1px solid ${theme.palette.divider}` }}>
                                <Typography variant="caption" sx={{ fontWeight: 600, color: 'text.secondary' }}>
                                    📊 Bike Details
                                </Typography>
                                <Box sx={{ mt: 1, fontSize: '0.875rem', color: 'text.secondary' }}>
                                    <Typography variant="caption" display="block">
                                        <strong>Total KM:</strong> {selectedBike.totalKm.toLocaleString()}
                                    </Typography>
                                    <Typography variant="caption" display="block">
                                        <strong>Last Service:</strong> {selectedBike.lastService}
                                    </Typography>
                                    <Typography variant="caption" display="block" sx={{ mt: 1 }}>
                                        <strong>Features:</strong>
                                    </Typography>
                                    <Box sx={{ mt: 0.5, display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                                        {selectedBike.features.slice(0, 2).map((feat, idx) => (
                                            <Typography
                                                key={idx}
                                                variant="caption"
                                                sx={{
                                                    bgcolor: 'primary.main',
                                                    color: 'white',
                                                    px: 0.75,
                                                    py: 0.25,
                                                    borderRadius: 0.5,
                                                }}
                                            >
                                                {feat}
                                            </Typography>
                                        ))}
                                    </Box>
                                </Box>
                            </Box>
                        </Paper>
                    </Grid>
                </Grid>
            </Box>
        </Dialog>
    );
};

export default PhotoMode;
