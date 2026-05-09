import React, { useState } from 'react';
import { 
  Box, 
  Typography, 
  Paper, 
  Table, 
  TableBody, 
  TableCell, 
  TableContainer, 
  TableHead, 
  TableRow,
  TablePagination,
  Chip,
  IconButton,
  TextField,
  InputAdornment,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Grid,
  Divider
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import VisibilityIcon from '@mui/icons-material/Visibility';
import NotificationsActiveIcon from '@mui/icons-material/NotificationsActive';
import CloseIcon from '@mui/icons-material/Close';

// Mock alerts data
const mockAlerts = [
  {
    id: 'a1',
    timestamp: '2023-06-15 14:23:45',
    type: 'Weapon Detection',
    location: 'Main Entrance',
    source: 'CCTV 1',
    severity: 'Critical',
    status: 'New',
    details: {
      weaponType: 'Gun',
      confidence: '94.7%',
      personDescription: 'Male, Black Jacket',
      actionTaken: 'Security alerted, lockdown initiated',
      responseTime: '45 seconds',
      threatLevel: 'Extreme'
    }
  },
  {
    id: 'a2',
    timestamp: '2023-06-15 13:17:32',
    type: 'Weapon Detection',
    location: 'East Wing',
    source: 'Body Cam 1',
    severity: 'High',
    status: 'Investigating',
    details: {
      weaponType: 'Knife',
      confidence: '87.3%',
      personDescription: 'Female, Red Shirt',
      actionTaken: 'Officer dispatched',
      responseTime: '2 minutes',
      threatLevel: 'Moderate'
    }
  },
  {
    id: 'a3',
    timestamp: '2023-06-15 12:05:18',
    type: 'Abnormal Behavior',
    location: 'Parking Lot',
    source: 'CCTV 3',
    severity: 'High',
    status: 'New',
    details: {
      behaviorType: 'Aggressive Movement',
      confidence: '89.2%',
      personDescription: 'Group of 3 individuals',
      actionTaken: 'Security monitoring',
      responseTime: '1 minute',
      threatLevel: 'Moderate'
    }
  },
  { 
    id: 'a4', 
    timestamp: '2023-06-15 10:45:23', 
    type: 'Unauthorized Access', 
    location: 'North Gate', 
    source: 'CCTV 1',
    severity: 'High',
    status: 'New',
    details: {
      accessPoint: 'Service entrance',
      personDescription: 'Unknown male, wearing maintenance uniform',
      actionTaken: 'Access denied, security alerted',
      responseTime: '30 seconds',
      threatLevel: 'Moderate'
    }
  },
  { 
    id: 'a5', 
    timestamp: '2023-06-15 09:32:17', 
    type: 'Suspicious Activity', 
    location: 'East Wing', 
    source: 'Drone 2',
    severity: 'Medium',
    status: 'Investigating',
    details: {
      activityType: 'Loitering',
      duration: '15 minutes',
      personDescription: 'Male, gray hoodie',
      actionTaken: 'Verbal warning issued',
      responseTime: '5 minutes',
      threatLevel: 'Low'
    }
  },
  {
    id: 'a6',
    timestamp: '2023-06-15 08:45:23',
    type: 'Weapon Detection',
    location: 'West Gate',
    source: 'CCTV 4',
    severity: 'Critical',
    status: 'Investigating',
    details: {
      weaponType: 'Explosive',
      confidence: '96.1%',
      personDescription: 'Male, Blue Backpack',
      actionTaken: 'Bomb squad notified, area evacuated',
      responseTime: '2 minutes',
      threatLevel: 'Extreme'
    }
  },
  { 
    id: 'a7', 
    timestamp: '2023-06-15 08:17:45', 
    type: 'Watchlist Match', 
    location: 'Parking Lot', 
    source: 'CCTV 3',
    severity: 'High',
    status: 'Resolved',
    details: {
      matchConfidence: '92.8%',
      watchlistCategory: 'Known Offender',
      personDescription: 'Male, 40s, tattoo on neck',
      actionTaken: 'Detained for questioning',
      responseTime: '3 minutes',
      threatLevel: 'High'
    }
  },
  { 
    id: 'a8', 
    timestamp: '2023-06-15 07:55:12', 
    type: 'Unattended Baggage', 
    location: 'Main Entrance', 
    source: 'CCTV 1',
    severity: 'Medium',
    status: 'New',
    details: {
      baggageType: 'Black duffel bag',
      timeUnattended: '7 minutes',
      proximityToSensitiveAreas: 'High',
      actionTaken: 'Area cordoned off',
      responseTime: '4 minutes',
      threatLevel: 'Medium'
    }
  },
  { 
    id: 'a9', 
    timestamp: '2023-06-14 23:12:33', 
    type: 'Perimeter Breach', 
    location: 'South Fence', 
    source: 'Drone 1',
    severity: 'Critical',
    status: 'Resolved',
    details: {
      breachMethod: 'Fence cutting',
      estimatedPersons: '2',
      detectionMethod: 'Motion sensors',
      actionTaken: 'Security team dispatched, suspects apprehended',
      responseTime: '6 minutes',
      threatLevel: 'High'
    }
  },
  { 
    id: 'a10', 
    timestamp: '2023-06-14 21:45:09', 
    type: 'Suspicious Vehicle', 
    location: 'West Gate', 
    source: 'Body Cam 2',
    severity: 'High',
    status: 'Investigating',
    details: {
      vehicleDescription: 'White van, no license plate',
      occupants: '2-3 individuals',
      suspiciousActivity: 'Circling facility multiple times',
      actionTaken: 'License plate recognition activated',
      responseTime: '8 minutes',
      threatLevel: 'Medium'
    }
  },
  {
    id: 'a11',
    timestamp: '2023-06-16 07:12:33',
    type: 'Weapon Detection',
    location: 'Conference Room B',
    source: 'Indoor Cam 5',
    severity: 'Critical',
    status: 'New',
    details: {
      weaponType: 'Assault Rifle',
      confidence: '98.2%',
      personDescription: 'Male, Security Uniform',
      actionTaken: 'Immediate lockdown, SWAT team alerted',
      responseTime: '30 seconds',
      threatLevel: 'Extreme'
    }
  },
  {
    id: 'a12',
    timestamp: '2023-06-16 06:45:18',
    type: 'Abnormal Behavior',
    location: 'Server Room',
    source: 'Indoor Cam 3',
    severity: 'High',
    status: 'Investigating',
    details: {
      behaviorType: 'Unauthorized Access Attempt',
      confidence: '91.5%',
      personDescription: 'Female, IT Department Badge',
      actionTaken: 'Access denied, supervisor notified',
      responseTime: '2 minutes',
      threatLevel: 'High'
    }
  },
  {
    id: 'a13',
    timestamp: '2023-06-16 05:33:27',
    type: 'Suspicious Activity',
    location: 'Loading Dock',
    source: 'CCTV 7',
    severity: 'Medium',
    status: 'New',
    details: {
      activityType: 'Unauthorized Package Delivery',
      duration: '10 minutes',
      personDescription: 'Delivery personnel, unknown company',
      actionTaken: 'Package inspection initiated',
      responseTime: '7 minutes',
      threatLevel: 'Medium'
    }
  },
  {
    id: 'a14',
    timestamp: '2023-06-16 04:22:15',
    type: 'Weapon Detection',
    location: 'Employee Entrance',
    source: 'Body Cam 3',
    severity: 'High',
    status: 'Resolved',
    details: {
      weaponType: 'Concealed Handgun',
      confidence: '89.7%',
      personDescription: 'Male, Maintenance Staff',
      actionTaken: 'Individual detained, weapon confiscated',
      responseTime: '3 minutes',
      threatLevel: 'High',
      resolution: 'Licensed security personnel, verification completed'
    }
  },
  {
    id: 'a15',
    timestamp: '2023-06-16 03:17:42',
    type: 'Perimeter Breach',
    location: 'East Fence',
    source: 'Drone 3',
    severity: 'Critical',
    status: 'Investigating',
    details: {
      breachMethod: 'Climbing equipment',
      estimatedPersons: '1',
      detectionMethod: 'Thermal imaging',
      actionTaken: 'Perimeter team deployed with K9 unit',
      responseTime: '4 minutes',
      threatLevel: 'High'
    }
  }
];

const Alerts = () => {
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const [searchTerm, setSearchTerm] = useState('');
  const [severityFilter, setSeverityFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [typeFilter, setTypeFilter] = useState('');
  const [openDialog, setOpenDialog] = useState(false);
  const [selectedAlert, setSelectedAlert] = useState(null);

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const handleOpenDetails = (alert) => {
    setSelectedAlert(alert);
    setOpenDialog(true);
  };

  const handleCloseDetails = () => {
    setOpenDialog(false);
  };

  const getSeverityColor = (severity) => {
    switch(severity) {
      case 'Critical': return '#FF0000';
      case 'High': return '#FF5722';
      case 'Medium': return '#FFC107';
      case 'Low': return '#4CAF50';
      default: return '#757575';
    }
  };

  const getStatusColor = (status) => {
    switch(status) {
      case 'New': return '#00BFFF';
      case 'Investigating': return '#FFC107';
      case 'Resolved': return '#4CAF50';
      default: return '#757575';
    }
  };

  const filteredAlerts = mockAlerts.filter(alert => {
    const matchesSearch = searchTerm === '' || 
      alert.type.toLowerCase().includes(searchTerm.toLowerCase()) ||
      alert.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
      alert.source.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesSeverity = severityFilter === '' || alert.severity === severityFilter;
    const matchesStatus = statusFilter === '' || alert.status === statusFilter;
    const matchesType = typeFilter === '' || alert.type === typeFilter;
    
    return matchesSearch && matchesSeverity && matchesStatus && matchesType;
  });

  return (
    <Box>
      <Typography variant="h4" sx={{ mb: 4, fontWeight: 'bold' }}>
        Alerts & Events
      </Typography>
      
      <Box sx={{ mb: 3, display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 2 }}>
        <TextField
          placeholder="Search alerts..."
          variant="outlined"
          size="small"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          sx={{ minWidth: 300 }}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon />
              </InputAdornment>
            ),
          }}
        />
        
        <Box sx={{ display: 'flex', gap: 2 }}>
          <FormControl size="small" sx={{ minWidth: 150 }}>
            <InputLabel>Alert Type</InputLabel>
            <Select
              value={typeFilter}
              label="Alert Type"
              onChange={(e) => setTypeFilter(e.target.value)}
            >
              <MenuItem value="">All Types</MenuItem>
              <MenuItem value="Weapon Detection">Weapon Detection</MenuItem>
              <MenuItem value="Abnormal Behavior">Abnormal Behavior</MenuItem>
              <MenuItem value="Unauthorized Access">Unauthorized Access</MenuItem>
              <MenuItem value="Suspicious Activity">Suspicious Activity</MenuItem>
              <MenuItem value="Watchlist Match">Watchlist Match</MenuItem>
              <MenuItem value="Unattended Baggage">Unattended Baggage</MenuItem>
              <MenuItem value="Perimeter Breach">Perimeter Breach</MenuItem>
              <MenuItem value="Suspicious Vehicle">Suspicious Vehicle</MenuItem>
            </Select>
          </FormControl>
          
          <FormControl size="small" sx={{ minWidth: 150 }}>
            <InputLabel>Severity</InputLabel>
            <Select
              value={severityFilter}
              label="Severity"
              onChange={(e) => setSeverityFilter(e.target.value)}
            >
              <MenuItem value="">All Severities</MenuItem>
              <MenuItem value="Critical">Critical</MenuItem>
              <MenuItem value="High">High</MenuItem>
              <MenuItem value="Medium">Medium</MenuItem>
              <MenuItem value="Low">Low</MenuItem>
            </Select>
          </FormControl>
          
          <FormControl size="small" sx={{ minWidth: 150 }}>
            <InputLabel>Status</InputLabel>
            <Select
              value={statusFilter}
              label="Status"
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <MenuItem value="">All Statuses</MenuItem>
              <MenuItem value="New">New</MenuItem>
              <MenuItem value="Investigating">Investigating</MenuItem>
              <MenuItem value="Resolved">Resolved</MenuItem>
            </Select>
          </FormControl>
        </Box>
      </Box>
      
      <Paper sx={{ width: '100%', overflow: 'hidden' }}>
        <TableContainer>
          <Table stickyHeader>
            <TableHead>
              <TableRow>
                <TableCell>ID</TableCell>
                <TableCell>Timestamp</TableCell>
                <TableCell>Type</TableCell>
                <TableCell>Location</TableCell>
                <TableCell>Source</TableCell>
                <TableCell>Severity</TableCell>
                <TableCell>Status</TableCell>
                <TableCell align="center">Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {filteredAlerts
                .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                .map((alert) => (
                  <TableRow hover key={alert.id}>
                    <TableCell>{alert.id}</TableCell>
                    <TableCell>{alert.timestamp}</TableCell>
                    <TableCell>{alert.type}</TableCell>
                    <TableCell>{alert.location}</TableCell>
                    <TableCell>{alert.source}</TableCell>
                    <TableCell>
                      <Chip 
                        label={alert.severity} 
                        size="small"
                        sx={{ 
                          backgroundColor: `${getSeverityColor(alert.severity)}22`,
                          color: getSeverityColor(alert.severity),
                          fontWeight: 'medium'
                        }}
                      />
                    </TableCell>
                    <TableCell>
                      <Chip 
                        label={alert.status} 
                        size="small"
                        sx={{ 
                          backgroundColor: `${getStatusColor(alert.status)}22`,
                          color: getStatusColor(alert.status),
                          fontWeight: 'medium'
                        }}
                      />
                    </TableCell>
                    <TableCell align="center">
                      <IconButton 
                        size="small" 
                        color="primary"
                        onClick={() => handleOpenDetails(alert)}
                        title={alert.details ? 
                          `${alert.type === 'Weapon Detection' ? 
                            `Weapon: ${alert.details.weaponType}, Confidence: ${alert.details.confidence}, Action: ${alert.details.actionTaken}, Response: ${alert.details.responseTime}` : 
                            alert.type === 'Abnormal Behavior' ? 
                            `Behavior: ${alert.details.behaviorType}, Confidence: ${alert.details.confidence}, Action: ${alert.details.actionTaken}, Response: ${alert.details.responseTime}` : 
                            alert.details.actionTaken ? `Action: ${alert.details.actionTaken}, Response: ${alert.details.responseTime}, Threat: ${alert.details.threatLevel}` :
                            ''
                          }` : 
                          'View details'
                        }
                      >
                        <VisibilityIcon fontSize="small" />
                      </IconButton>
                    </TableCell>
                  </TableRow>
              ))}
              {filteredAlerts.length === 0 && (
                <TableRow>
                  <TableCell colSpan={8} align="center">
                    <Box sx={{ py: 3, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 1 }}>
                      <NotificationsActiveIcon sx={{ fontSize: 40, color: 'text.secondary' }} />
                      <Typography variant="body1" color="text.secondary">
                        No alerts found matching your filters
                      </Typography>
                    </Box>
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>
        <TablePagination
          rowsPerPageOptions={[5, 10, 25]}
          component="div"
          count={filteredAlerts.length}
          rowsPerPage={rowsPerPage}
          page={page}
          onPageChange={handleChangePage}
          onRowsPerPageChange={handleChangeRowsPerPage}
        />
      </Paper>
      
      {/* Alert Details Dialog */}
      <Dialog 
        open={openDialog} 
        onClose={handleCloseDetails}
        maxWidth="md"
        fullWidth
      >
        {selectedAlert && (
          <>
            <DialogTitle sx={{ 
              display: 'flex', 
              justifyContent: 'space-between',
              alignItems: 'center',
              bgcolor: `${getSeverityColor(selectedAlert.severity)}22`,
              color: getSeverityColor(selectedAlert.severity),
              fontWeight: 'bold'
            }}>
              {selectedAlert.type} Alert
              <IconButton onClick={handleCloseDetails} size="small">
                <CloseIcon />
              </IconButton>
            </DialogTitle>
            <DialogContent sx={{ pt: 3 }}>
              <Grid container spacing={3}>
                <Grid item xs={12} md={6}>
                  <Typography variant="subtitle1" fontWeight="bold">Basic Information</Typography>
                  <Box sx={{ mt: 1 }}>
                    <Typography><strong>ID:</strong> {selectedAlert.id}</Typography>
                    <Typography><strong>Timestamp:</strong> {selectedAlert.timestamp}</Typography>
                    <Typography><strong>Location:</strong> {selectedAlert.location}</Typography>
                    <Typography><strong>Source:</strong> {selectedAlert.source}</Typography>
                    <Typography>
                      <strong>Severity:</strong> 
                      <Chip 
                        label={selectedAlert.severity} 
                        size="small"
                        sx={{ 
                          ml: 1,
                          backgroundColor: `${getSeverityColor(selectedAlert.severity)}22`,
                          color: getSeverityColor(selectedAlert.severity),
                          fontWeight: 'medium'
                        }}
                      />
                    </Typography>
                    <Typography>
                      <strong>Status:</strong> 
                      <Chip 
                        label={selectedAlert.status} 
                        size="small"
                        sx={{ 
                          ml: 1,
                          backgroundColor: `${getStatusColor(selectedAlert.status)}22`,
                          color: getStatusColor(selectedAlert.status),
                          fontWeight: 'medium'
                        }}
                      />
                    </Typography>
                  </Box>
                </Grid>
                
                {selectedAlert.details && (
                  <Grid item xs={12} md={6}>
                    <Typography variant="subtitle1" fontWeight="bold">Detailed Information</Typography>
                    <Box sx={{ mt: 1 }}>
                      {selectedAlert.type === 'Weapon Detection' && (
                        <>
                          <Typography><strong>Weapon Type:</strong> {selectedAlert.details.weaponType}</Typography>
                          <Typography><strong>Confidence:</strong> {selectedAlert.details.confidence}</Typography>
                          <Typography><strong>Person Description:</strong> {selectedAlert.details.personDescription}</Typography>
                        </>
                      )}
                      
                      {selectedAlert.type === 'Abnormal Behavior' && (
                        <>
                          <Typography><strong>Behavior Type:</strong> {selectedAlert.details.behaviorType}</Typography>
                          <Typography><strong>Confidence:</strong> {selectedAlert.details.confidence}</Typography>
                          <Typography><strong>Person Description:</strong> {selectedAlert.details.personDescription}</Typography>
                        </>
                      )}
                      
                      {selectedAlert.details.actionTaken && (
                        <>
                          <Typography><strong>Action Taken:</strong> {selectedAlert.details.actionTaken}</Typography>
                          <Typography><strong>Response Time:</strong> {selectedAlert.details.responseTime}</Typography>
                          <Typography><strong>Threat Level:</strong> {selectedAlert.details.threatLevel}</Typography>
                        </>
                      )}
                      
                      {selectedAlert.details.resolution && (
                        <Typography><strong>Resolution:</strong> {selectedAlert.details.resolution}</Typography>
                      )}
                    </Box>
                  </Grid>
                )}
                
                <Grid item xs={12}>
                  <Divider sx={{ my: 2 }} />
                  <Typography variant="subtitle1" fontWeight="bold">Response Actions</Typography>
                  <Box sx={{ mt: 2, display: 'flex', gap: 2 }}>
                    <Button variant="contained" color="primary">Acknowledge</Button>
                    <Button variant="outlined" color="primary">Assign</Button>
                    <Button variant="outlined" color="error">Escalate</Button>
                  </Box>
                </Grid>
              </Grid>
            </DialogContent>
            <DialogActions>
              <Button onClick={handleCloseDetails}>Close</Button>
            </DialogActions>
          </>
        )}
      </Dialog>
    </Box>
  );
};

export default Alerts;