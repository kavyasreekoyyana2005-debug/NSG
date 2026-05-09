import React, { useState, useRef, useEffect } from 'react';
import { 
  Box, 
  Typography, 
  Grid, 
  Card, 
  CardContent, 
  Tabs, 
  Tab, 
  Button,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Chip,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Alert,
  IconButton,
  Badge
} from '@mui/material';
import VideocamIcon from '@mui/icons-material/Videocam';
import FlightIcon from '@mui/icons-material/Flight';
import PersonIcon from '@mui/icons-material/Person';
import FilterListIcon from '@mui/icons-material/FilterList';
import WarningIcon from '@mui/icons-material/Warning';
import CloseIcon from '@mui/icons-material/Close';
import FullscreenIcon from '@mui/icons-material/Fullscreen';
import * as tf from 'tensorflow.js';

// Mock video feed data
const mockVideoFeeds = {
  drones: [
    { id: 'd1', name: 'Drone 1 - North Perimeter', location: 'North Perimeter', status: 'active' },
    { id: 'd2', name: 'Drone 2 - East Wing', location: 'East Wing', status: 'active' },
    { id: 'd3', name: 'Drone 3 - South Gate', location: 'South Gate', status: 'inactive' },
    { id: 'd4', name: 'Drone 4 - West Boundary', location: 'West Boundary', status: 'active' },
  ],
  bodyCams: [
    { id: 'b1', name: 'Officer Singh - Main Gate', location: 'Main Gate', status: 'active' },
    { id: 'b2', name: 'Officer Kumar - Patrol', location: 'East Wing', status: 'active' },
    { id: 'b3', name: 'Officer Sharma - Checkpoint', location: 'Checkpoint Alpha', status: 'active' },
    { id: 'b4', name: 'Officer Patel - Rooftop', location: 'Rooftop', status: 'inactive' },
  ],
  cctv: [
    { id: 'c1', name: 'CCTV 1 - Main Entrance', location: 'Main Entrance', status: 'active' },
    { id: 'c2', name: 'CCTV 2 - Lobby', location: 'Lobby', status: 'active' },
    { id: 'c3', name: 'CCTV 3 - Parking', location: 'Parking Lot', status: 'active' },
    { id: 'c4', name: 'CCTV 4 - Rear Exit', location: 'Rear Exit', status: 'active' },
    { id: 'c5', name: 'CCTV 5 - Server Room', location: 'Server Room', status: 'active' },
    { id: 'c6', name: 'CCTV 6 - Armory', location: 'Armory', status: 'active' },
    { id: 'c7', name: 'CCTV 7 - Cafeteria', location: 'Cafeteria', status: 'inactive' },
    { id: 'c8', name: 'CCTV 8 - Training Area', location: 'Training Area', status: 'active' },
  ]
};

// Weapon and abnormal behavior detection model (mock implementation)
const detectThreats = (videoElement) => {
  // In a real implementation, this would use TensorFlow.js to analyze video frames
  // For this mock, we'll randomly detect threats
  const threats = [];
  
  if (Math.random() < 0.2) { // 20% chance to detect a weapon
    const weaponTypes = ['Gun', 'Knife', 'Explosive device', 'Suspicious object'];
    const weaponType = weaponTypes[Math.floor(Math.random() * weaponTypes.length)];
    threats.push({
      type: 'weapon',
      item: weaponType,
      confidence: Math.floor(Math.random() * 30 + 70) // 70-99% confidence
    });
  }
  
  if (Math.random() < 0.15) { // 15% chance to detect abnormal behavior
    const behaviors = ['Aggressive movement', 'Suspicious activity', 'Unauthorized access', 'Running'];
    const behavior = behaviors[Math.floor(Math.random() * behaviors.length)];
    threats.push({
      type: 'behavior',
      item: behavior,
      confidence: Math.floor(Math.random() * 30 + 70) // 70-99% confidence
    });
  }
  
  return threats;
};

// Video feed component
const VideoFeed = ({ feed, onThreatDetected }) => {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const [isLive, setIsLive] = useState(false);
  const [detectedThreats, setDetectedThreats] = useState([]);
  
  useEffect(() => {
    let videoStream = null;
    let detectionInterval = null;
    
    const startCamera = async () => {
      if (feed.status === 'active' && navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
        try {
          const stream = await navigator.mediaDevices.getUserMedia({ video: true });
          if (videoRef.current) {
            videoRef.current.srcObject = stream;
            videoStream = stream;
            setIsLive(true);
            
            // Start threat detection
            detectionInterval = setInterval(() => {
              const threats = detectThreats(videoRef.current);
              if (threats.length > 0) {
                setDetectedThreats(threats);
                onThreatDetected(feed, threats);
              }
            }, 3000); // Check every 3 seconds
          }
        } catch (err) {
          console.error("Error accessing camera:", err);
        }
      }
    };
    
    if (feed.status === 'active') {
      startCamera();
    }
    
    return () => {
      // Cleanup
      if (videoStream) {
        videoStream.getTracks().forEach(track => track.stop());
      }
      if (detectionInterval) {
        clearInterval(detectionInterval);
      }
    };
  }, [feed, onThreatDetected]);
  
  return (
    <Card sx={{ height: '100%', position: 'relative' }}>
      <Box 
        sx={{ 
          height: 180, 
          backgroundColor: '#1A1A1A',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          position: 'relative',
          overflow: 'hidden'
        }}
      >
        {feed.status === 'active' ? (
          <>
            <video 
              ref={videoRef} 
              autoPlay 
              muted 
              style={{ 
                width: '100%', 
                height: '100%', 
                objectFit: 'cover',
                display: isLive ? 'block' : 'none'
              }}
            />
            <canvas 
              ref={canvasRef} 
              style={{ 
                position: 'absolute', 
                top: 0, 
                left: 0, 
                width: '100%', 
                height: '100%',
                zIndex: 2
              }}
            />
            {!isLive && (
              <Box 
                sx={{ 
                  width: '100%', 
                  height: '100%', 
                  background: `linear-gradient(135deg, #121212 25%, #1E1E1E 25%, #1E1E1E 50%, #121212 50%, #121212 75%, #1E1E1E 75%, #1E1E1E 100%)`,
                  backgroundSize: '20px 20px',
                  animation: 'moveBackground 2s linear infinite',
                  '@keyframes moveBackground': {
                    '0%': { backgroundPosition: '0 0' },
                    '100%': { backgroundPosition: '20px 20px' },
                  },
                }}
              />
            )}
          </>
        ) : (
          <Typography variant="body1" color="text.secondary">Feed Offline</Typography>
        )}
        
        <Box 
          sx={{ 
            position: 'absolute', 
            top: 10, 
            right: 10, 
            backgroundColor: feed.status === 'active' ? '#4CAF50' : '#FF5722',
            width: 10,
            height: 10,
            borderRadius: '50%',
            boxShadow: feed.status === 'active' ? '0 0 8px #4CAF50' : 'none'
          }} 
        />
        
        <Box 
          sx={{ 
            position: 'absolute', 
            bottom: 10, 
            left: 10, 
            backgroundColor: 'rgba(0,0,0,0.7)',
            px: 1,
            borderRadius: 1
          }}
        >
          <Typography variant="caption" sx={{ color: '#fff' }}>
            {feed.location}
          </Typography>
        </Box>
        
        {detectedThreats.length > 0 && (
          <Box 
            sx={{ 
              position: 'absolute',
              top: 10,
              left: 10,
              backgroundColor: 'rgba(255, 0, 0, 0.8)',
              color: 'white',
              px: 1,
              py: 0.5,
              borderRadius: 1,
              display: 'flex',
              alignItems: 'center',
              zIndex: 3
            }}
          >
            <WarningIcon sx={{ fontSize: 16, mr: 0.5 }} />
            <Typography variant="caption">ALERT</Typography>
          </Box>
        )}
        
        <IconButton 
          sx={{ 
            position: 'absolute',
            bottom: 10,
            right: 10,
            backgroundColor: 'rgba(0,0,0,0.5)',
            color: 'white',
            '&:hover': {
              backgroundColor: 'rgba(0,0,0,0.7)'
            },
            zIndex: 3
          }}
          size="small"
        >
          <FullscreenIcon fontSize="small" />
        </IconButton>
      </Box>
      <CardContent>
        <Typography variant="subtitle1" sx={{ fontWeight: 'medium' }}>
          {feed.name}
        </Typography>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 1 }}>
          <Chip 
            label={feed.status === 'active' ? 'Live' : 'Offline'} 
            size="small"
            sx={{ 
              backgroundColor: feed.status === 'active' ? 'rgba(76, 175, 80, 0.1)' : 'rgba(255, 87, 34, 0.1)',
              color: feed.status === 'active' ? '#4CAF50' : '#FF5722',
              borderRadius: 1
            }}
          />
          <Typography variant="caption" color="text.secondary">
            ID: {feed.id}
          </Typography>
        </Box>
      </CardContent>
    </Card>
  );
};

const VideoFeeds = () => {
  const [tabValue, setTabValue] = useState(0);
  const [locationFilter, setLocationFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [alerts, setAlerts] = useState([]);
  const [showAlertDialog, setShowAlertDialog] = useState(false);
  const [currentAlert, setCurrentAlert] = useState(null);

  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
  };

  const handleThreatDetected = (feed, threats) => {
    const newAlert = {
      id: Date.now(),
      feed,
      threats,
      timestamp: new Date(),
      acknowledged: false
    };
    
    setAlerts(prevAlerts => [newAlert, ...prevAlerts]);
    setCurrentAlert(newAlert);
    setShowAlertDialog(true);
    
    // Send to Alerts page (in a real app, this would use context or Redux)
    // For now, we'll just log it
    console.log('New threat detected:', newAlert);
  };

  const handleCloseAlert = () => {
    setShowAlertDialog(false);
  };

  const handleAcknowledgeAlert = (alertId) => {
    setAlerts(prevAlerts => 
      prevAlerts.map(alert => 
        alert.id === alertId ? { ...alert, acknowledged: true } : alert
      )
    );
    setShowAlertDialog(false);
  };

  const getFeeds = () => {
    let feeds;
    switch(tabValue) {
      case 0: feeds = [...mockVideoFeeds.drones, ...mockVideoFeeds.bodyCams, ...mockVideoFeeds.cctv]; break;
      case 1: feeds = mockVideoFeeds.drones; break;
      case 2: feeds = mockVideoFeeds.bodyCams; break;
      case 3: feeds = mockVideoFeeds.cctv; break;
      default: feeds = [];
    }

    // Apply filters
    return feeds.filter(feed => {
      const matchesLocation = !locationFilter || feed.location === locationFilter;
      const matchesStatus = !statusFilter || feed.status === statusFilter;
      return matchesLocation && matchesStatus;
    });
  };

  const getLocations = () => {
    const allFeeds = [...mockVideoFeeds.drones, ...mockVideoFeeds.bodyCams, ...mockVideoFeeds.cctv];
    return [...new Set(allFeeds.map(feed => feed.location))];
  };

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
        <Typography variant="h4" sx={{ fontWeight: 'bold' }}>
          Video Feeds
        </Typography>
        
        <Badge badgeContent={alerts.filter(a => !a.acknowledged).length} color="error">
          <Button 
            variant="contained" 
            color="error" 
            startIcon={<WarningIcon />}
            onClick={() => {
              if (alerts.length > 0 && !showAlertDialog) {
                setCurrentAlert(alerts[0]);
                setShowAlertDialog(true);
              }
            }}
            disabled={alerts.length === 0}
          >
            Alerts
          </Button>
        </Badge>
      </Box>
      
      <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 3 }}>
        <Tabs 
          value={tabValue} 
          onChange={handleTabChange}
          variant="scrollable"
          scrollButtons="auto"
          sx={{
            '& .MuiTab-root': {
              minWidth: 120,
            },
            '& .Mui-selected': {
              color: 'primary.main',
            },
            '& .MuiTabs-indicator': {
              backgroundColor: 'primary.main',
            },
          }}
        >
          <Tab 
            icon={<VideocamIcon />} 
            label="All Feeds" 
            iconPosition="start"
          />
          <Tab 
            icon={<FlightIcon />} 
            label="Drones" 
            iconPosition="start"
          />
          <Tab 
            icon={<PersonIcon />} 
            label="Body Cams" 
            iconPosition="start"
          />
          <Tab 
            icon={<VideocamIcon />} 
            label="CCTV" 
            iconPosition="start"
          />
        </Tabs>
      </Box>
      
      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
        <Box sx={{ display: 'flex', gap: 2 }}>
          <FormControl size="small" sx={{ minWidth: 150 }}>
            <InputLabel>Location</InputLabel>
            <Select
              value={locationFilter}
              label="Location"
              onChange={(e) => setLocationFilter(e.target.value)}
            >
              <MenuItem value="">All Locations</MenuItem>
              {getLocations().map(location => (
                <MenuItem key={location} value={location}>{location}</MenuItem>
              ))}
            </Select>
          </FormControl>
          
          <FormControl size="small" sx={{ minWidth: 150 }}>
            <InputLabel>Status</InputLabel>
            <Select
              value={statusFilter}
              label="Status"
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <MenuItem value="">All Status</MenuItem>
              <MenuItem value="active">Active</MenuItem>
              <MenuItem value="inactive">Inactive</MenuItem>
            </Select>
          </FormControl>
        </Box>
        
        <Button 
          variant="outlined" 
          startIcon={<FilterListIcon />}
          onClick={() => {
            setLocationFilter('');
            setStatusFilter('');
          }}
        >
          Clear Filters
        </Button>
      </Box>
      
      <Grid container spacing={3}>
        {getFeeds().map((feed) => (
          <Grid item xs={12} sm={6} md={4} lg={3} key={feed.id}>
            <VideoFeed feed={feed} onThreatDetected={handleThreatDetected} />
          </Grid>
        ))}
      </Grid>
      
      {/* Alert Dialog */}
      <Dialog 
        open={showAlertDialog} 
        onClose={handleCloseAlert}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle sx={{ bgcolor: 'error.main', color: 'white', display: 'flex', alignItems: 'center' }}>
          <WarningIcon sx={{ mr: 1 }} />
          Security Alert
          <IconButton
            aria-label="close"
            onClick={handleCloseAlert}
            sx={{
              position: 'absolute',
              right: 8,
              top: 8,
              color: 'white'
            }}
          >
            <CloseIcon />
          </IconButton>
        </DialogTitle>
        <DialogContent sx={{ mt: 2 }}>
          {currentAlert && (
            <>
              <Alert severity="error" sx={{ mb: 2 }}>
                Threat detected on {currentAlert.feed.name} at {currentAlert.timestamp.toLocaleTimeString()}
              </Alert>
              
              <Typography variant="subtitle1" sx={{ fontWeight: 'bold', mb: 1 }}>
                Detected Threats:
              </Typography>
              
              {currentAlert.threats.map((threat, index) => (
                <Box key={index} sx={{ mb: 2, p: 2, bgcolor: 'rgba(255, 0, 0, 0.05)', borderRadius: 1 }}>
                  <Typography variant="body1" sx={{ fontWeight: 'medium' }}>
                    {threat.type === 'weapon' ? '🔫 Weapon Detected:' : '⚠️ Suspicious Behavior:'}
                  </Typography>
                  <Typography variant="body2">
                    {threat.item} (Confidence: {threat.confidence}%)
                  </Typography>
                </Box>
              ))}
              
              <Typography variant="subtitle1" sx={{ mt: 2 }}>
                Location: {currentAlert.feed.location}
              </Typography>
            </>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseAlert}>Dismiss</Button>
          <Button 
            variant="contained" 
            color="primary" 
            onClick={() => currentAlert && handleAcknowledgeAlert(currentAlert.id)}
          >
            Acknowledge
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default VideoFeeds;