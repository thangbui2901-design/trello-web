import React from 'react'
import Box from '@mui/material/Box'
import Menu from '@mui/material/Menu'
import Divider from '@mui/material/Divider'
import MenuItem from '@mui/material/MenuItem'
import ListItemIcon from '@mui/material/ListItemIcon'
import Avatar from '@mui/material/Avatar'
import Tooltip from '@mui/material/Tooltip'
import IconButton from '@mui/material/IconButton'
import PersonAdd from '@mui/icons-material/PersonAdd'
import Settings from '@mui/icons-material/Settings'
import Logout from '@mui/icons-material/Logout'

function Profiles() {
    const [anchorEl, setAnchorEl] = React.useState(null)
    const open = Boolean(anchorEl)
    const handleClick = (event) => {
        setAnchorEl(event.currentTarget)
    }
    const handleClose = () => {
        setAnchorEl(null)
}

    return (
    <Box>
      <Tooltip title="Account settings">
          <IconButton
            onClick={handleClick}
            size="small"
            sx={{ padding: 0 }}
            aria-controls={open ? 'basic-menu-profiles' : undefined}
            aria-haspopup="true"
            aria-expanded={open ? 'true' : undefined}
          >
            <Avatar 
                sx={{ width: 32, height: 32 }}
                alt='BuiDucThang'
                src='https://scontent.fhan14-2.fna.fbcdn.net/v/t39.30808-6/484840533_1381599183280382_7498491467239407949_n.jpg?stp=dst-jpg_tt6&cstp=mx604x604&ctp=s604x604&_nc_cat=100&ccb=1-7&_nc_sid=a5f93a&_nc_eui2=AeEl0EH-BdhH55F4jCWzuZ_r4nzygeB4nxTifPKB4HifFH2D2YKo8loSmG0ngbPNfO-x2-KPIgiTZi_f0S1V7mC1&_nc_ohc=qdLkIO5_zIUQ7kNvwGfsw60&_nc_oc=AdqhxR4B1Q5f9gqvAVimC1n_zrrpRcrCvYdYisr9SYC8wTd9e5N5jGmqQeKd9I4YXki2RjqNIoi2dp2JtAPEfZmF&_nc_zt=23&_nc_ht=scontent.fhan14-2.fna&_nc_gid=X2cMmNACAI8cd9j_um_ZGw&_nc_ss=7b2a8&oh=00_AQL-roEeQeQxOx232mzpHVUEvcx0T_NnpYKzpZXQavazaw&oe=6AABD530'
            />
          </IconButton>
        </Tooltip>
      
      <Menu
        id="basic-menu-profiles"
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
        MenuListProps={{
          'aria-labelledby': 'basic-button-profiles'
        }}
      >
        <MenuItem  >
          <Avatar sx={{ width: '28px', height: '28px', mr: 2 }} /> Profile
        </MenuItem>
        <MenuItem >
          <Avatar sx={{ width: '28px', height: '28px', mr: 2 }} /> My account
        </MenuItem>
        <Divider />
        <MenuItem >
          <ListItemIcon>
            <PersonAdd fontSize="small" />
          </ListItemIcon>
          Add another account
        </MenuItem>
        <MenuItem >
          <ListItemIcon>
            <Settings fontSize="small" />
          </ListItemIcon>
          Settings
        </MenuItem>
        <MenuItem >
          <ListItemIcon>
            <Logout fontSize="small" />
          </ListItemIcon>
          Logout
        </MenuItem>
      </Menu>
    </Box>
  )
}

export default Profiles
