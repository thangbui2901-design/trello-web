import Box from '@mui/material/Box'
import Chip from '@mui/material/Chip'
import DashboardIcon from '@mui/icons-material/Dashboard'
import VpnLockIcon from '@mui/icons-material/VpnLock'
import AddToDriveIcon from '@mui/icons-material/AddToDrive'
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome'
import FilterListIcon from '@mui/icons-material/FilterList'
import Avatar from '@mui/material/Avatar'
import AvatarGroup from '@mui/material/AvatarGroup'
import Tooltip from '@mui/material/Tooltip'
import Button from '@mui/material/Button'
import PersonAddIcon from '@mui/icons-material/PersonAdd'


const MenuStyle = {
  color: 'white', 
  backgroundColor: 'transparent',
  border: 'none',
  paddingX: '5px',
  borderRadius: '4px',
  '.MuiSvgIcon-root': {
    color: 'white'
  },
  '&:hover': {
    bgcolor: 'primary.50'
  }
}

function BoardBar() {
  return (
    <Box sx = {{  
        width: '100%',
        height: (theme) => theme.trello.boardBarHeight,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 2,
        paddingX: 2,
        overflow: 'auto',
        bgcolor: (theme) => (theme.palette.mode === 'dark' ? '#34495e' : '#1976d2'),
        borderBottom: '0.5px solid #00bfa5',
        '&::-webkit-scrollbar-track': { m: 2 }
      }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }} >
          <Chip 
            sx={MenuStyle}
            icon={<DashboardIcon />} 
            label="MernStack Board" 
            clickable
          />
          <Chip 
            sx={MenuStyle}
            icon={<VpnLockIcon />} 
            label="Public/Private Workspaces" 
            clickable
          />
          <Chip 
            sx={MenuStyle}
            icon={<AddToDriveIcon  />} 
            label="Add to Google Drive" 
            clickable
          />
          <Chip 
            sx={MenuStyle}
            icon={<AutoAwesomeIcon  />} 
            label="Automation" 
            clickable
          />
          <Chip 
            sx={MenuStyle}
            icon={<FilterListIcon  />} 
            label="Filters" 
            clickable
          />
        </Box>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }} >
          <Button 
            variant="outlined" 
            startIcon={<PersonAddIcon />}
            sx={{ 
              color: 'white',
              borderColor: 'white',
              '&:hover': { borderColor: 'white' }
           }}
          >
            Invite
          </Button>
          <AvatarGroup 
            max={7}
            sx={{
              gap: '10px',
              '& .MuiAvatar-root': {
                width: 34,
                height: 34,
                fontSize: '16px',
                border: 'none',
                color: 'white',
                cursor: 'pointer',
                '&:first-of-type': { bgcolor: '#a4b0de' }
              }
            }}
          >
            <Tooltip title="buiducthang">
              <Avatar 
                alt="buiducthang" 
                src="https://scontent.fhan14-2.fna.fbcdn.net/v/t39.30808-6/484840533_1381599183280382_7498491467239407949_n.jpg?stp=dst-jpg_tt6&cstp=mx604x604&ctp=s604x604&_nc_cat=100&ccb=1-7&_nc_sid=a5f93a&_nc_eui2=AeEl0EH-BdhH55F4jCWzuZ_r4nzygeB4nxTifPKB4HifFH2D2YKo8loSmG0ngbPNfO-x2-KPIgiTZi_f0S1V7mC1&_nc_ohc=qdLkIO5_zIUQ7kNvwGfsw60&_nc_oc=AdqhxR4B1Q5f9gqvAVimC1n_zrrpRcrCvYdYisr9SYC8wTd9e5N5jGmqQeKd9I4YXki2RjqNIoi2dp2JtAPEfZmF&_nc_zt=23&_nc_ht=scontent.fhan14-2.fna&_nc_gid=X2cMmNACAI8cd9j_um_ZGw&_nc_ss=7b2a8&oh=00_AQL-roEeQeQxOx232mzpHVUEvcx0T_NnpYKzpZXQavazaw&oe=6AABD530" 
              />
            </Tooltip>
            <Tooltip title="buiducthang">
              <Avatar 
                alt="buiducthang" 
                src="https://jbagy.me/wp-content/uploads/2025/03/anh-avatar-vo-tri-meo-1.jpg" 
              />
            </Tooltip>
            <Tooltip title="buiducthang">
              <Avatar 
                alt="buiducthang" 
                src="https://jbagy.me/wp-content/uploads/2025/03/anh-avatar-vo-tri-meo-4.jpg" 
              />
            </Tooltip>
            <Tooltip title="buiducthang">
              <Avatar 
                alt="buiducthang" 
                src="https://jbagy.me/wp-content/uploads/2025/03/anh-meo-vo-tri-2.jpg" 
              />
            </Tooltip>
            <Tooltip title="buiducthang">
              <Avatar 
                alt="buiducthang" 
                src='https://jbagy.me/wp-content/uploads/2025/03/hinh-anh-cute-avatar-vo-tri-1.jpg'
              />
            </Tooltip>
            <Tooltip title="buiducthang">
              <Avatar 
                alt="buiducthang" 
                src='https://jbagy.me/wp-content/uploads/2025/03/hinh-anh-cute-avatar-vo-tri-3.jpg'
              />
            </Tooltip>
            <Tooltip title="buiducthang">
              <Avatar 
                alt="buiducthang" 
                src='https://jbagy.me/wp-content/uploads/2025/03/hinh-anh-cute-avatar-vo-tri-6.jpg'
              />
            </Tooltip>
            <Tooltip title="buiducthang">
              <Avatar 
                alt="buiducthang" 
                src='https://jbagy.me/wp-content/uploads/2025/03/hinh-anh-cute-avatar-vo-tri-1.jpg'
              />
            </Tooltip>
            <Tooltip title="buiducthang">
              <Avatar 
                alt="buiducthang" 
                src='https://jbagy.me/wp-content/uploads/2025/03/hinh-anh-cute-avatar-vo-tri-3.jpg'
              />
            </Tooltip>
            <Tooltip title="buiducthang">
              <Avatar 
                alt="buiducthang" 
                src='https://jbagy.me/wp-content/uploads/2025/03/hinh-anh-cute-avatar-vo-tri-6.jpg'
              />
            </Tooltip>
          </AvatarGroup>
        </Box>
      </Box>
  )
}

export default BoardBar
