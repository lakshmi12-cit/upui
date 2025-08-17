// Header.jsx
import React, { useState } from "react";
import {
  Box,
  Typography,
  IconButton,
  InputBase,
  Avatar,
  Badge,
  ToggleButton,
  ToggleButtonGroup,
} from "@mui/material";
import {
  Search as SearchIcon,
  Notifications as NotificationsIcon,
} from "@mui/icons-material";
import BookmarkBorderOutlinedIcon from "@mui/icons-material/BookmarkBorderOutlined";
import GridViewOutlinedIcon from "@mui/icons-material/GridViewOutlined";
import KeyOutlinedIcon from "@mui/icons-material/KeyOutlined";
import DriveFileRenameOutlineIcon from "@mui/icons-material/DriveFileRenameOutline";
import CalendarMonthOutlinedIcon from "@mui/icons-material/CalendarMonthOutlined";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import dayjs from "dayjs";

const Header = () => {
  const [selectedDate, setSelectedDate] = useState(null);
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [searchValue, setSearchValue] = useState("");
  const [tab, setTab] = useState("workspace");

  const handleDateChange = (date) => {
    setSelectedDate(date);
    setShowDatePicker(false);
  };

  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "8px 16px",
        background: "white",
        borderBottom: "1px solid #e5e7eb",
        position: "sticky",
        top: 0,
        zIndex: 1000,
      }}
    >
      {/* Left Section */}
     <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
  {/* Mini Sidebar Icon */}
  <Box
    sx={{
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      gap: "4px",
      paddingY: "2px",
      paddingRight: "2px",
    }}
  >
    {/* Line 1 */}
    <Box
      sx={{
        width: "14px",
        height: "2px",
        bgcolor: "#374151",
        borderRadius: "1px",
        marginLeft: "auto",
      }}
    />
    {/* Line 2 */}
    <Box
      sx={{
        width: "20px",
        height: "2px",
        bgcolor: "#374151",
        borderRadius: "1px",
      }}
    />
    {/* Line 3 */}
    <Box
      sx={{
        width: "14px",
        height: "2px",
        bgcolor: "#374151",
        borderRadius: "1px",
        marginRight: "auto",
      }}
    />
  </Box>

  {/* App Name */}
  <Typography
    sx={{
      fontSize: "18px",
      fontWeight: 600,
      color: "#0f172a",
      lineHeight: 1,
    }}
  >
    Nest
  </Typography>

  {/* Toggle Tabs */}
  <ToggleButtonGroup
    value={tab}
    exclusive
    onChange={(e, newValue) => newValue && setTab(newValue)}
    sx={{
      borderRadius: "50px",
      overflow: "hidden",
      bgcolor: "#e5e7eb",
      ml: 2,
      "& .MuiToggleButton-root": {
        textTransform: "none",
        fontSize: "14px",
        fontWeight: 500,
        px: 3,
        py: 0.8,
        border: "none",
        borderRadius: "50px !important",
        color: "#374151",
        flex: 1,
        whiteSpace: "nowrap",
      },
      "& .Mui-selected": {
        backgroundColor: "#0ea5e9 !important",
        color: "white !important",
      },
    }}
  >
    <ToggleButton value="workspace">My Workspace</ToggleButton>
    <ToggleButton value="manager">Manager Hub</ToggleButton>
  </ToggleButtonGroup>
</Box>


      {/* Right Section */}
      <Box sx={{ display: "flex", alignItems: "center", gap: 3 }}>
        {/* Search Box */}
        <Box sx={{ position: "relative", width: "240px" }}>
          <SearchIcon
            sx={{
              position: "absolute",
              left: "12px",
              top: "50%",
              transform: "translateY(-50%)",
              color: "#6b7280",
              fontSize: "20px",
            }}
          />
          <InputBase
            placeholder="Search…"
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
            sx={{
              padding: "8px 12px 8px 40px",
              borderBottom: "1px solid #e5e7eb",
              width: "100%",
              fontSize: "14px",
            }}
          />
        </Box>

        {/* Icons */}
        <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
          {/* Calendar with green tick */}
          <Box
            sx={{ position: "relative", display: "flex", alignItems: "center" }}
          >
            <IconButton
              sx={{ color: "#6b7280", padding: "4px", position: "relative" }}
              onClick={() => setShowDatePicker(!showDatePicker)}
            >
              <CalendarMonthOutlinedIcon sx={{ fontSize: 28, color: "gray" }} />
              <Box
                sx={{
                  position: "absolute",
                  top: 6,
                  right: 6,
                  width: 14,
                  height: 14,
                  borderRadius: "50%",
                  backgroundColor: "#10b981",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="10"
                  height="10"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="white"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              </Box>
            </IconButton>

            {selectedDate && (
              <Typography
                sx={{ marginLeft: "6px", fontSize: "12px", color: "#6b7280" }}
              >
                {dayjs(selectedDate).format("DD-MMM-YYYY")}
              </Typography>
            )}

            {showDatePicker && (
              <Box
                sx={{
                  position: "absolute",
                  top: "100%",
                  left: 0,
                  zIndex: 1000,
                  marginTop: "8px",
                  backgroundColor: "white",
                  borderRadius: "8px",
                  boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
                }}
              >
                <LocalizationProvider dateAdapter={AdapterDayjs}>
                  <DatePicker
                    value={selectedDate}
                    onChange={handleDateChange}
                    slotProps={{
                      textField: { size: "small", style: { display: "none" } },
                    }}
                    open={true}
                    onClose={() => setShowDatePicker(false)}
                  />
                </LocalizationProvider>
              </Box>
            )}
          </Box>

          {/* Other icons */}
          <IconButton sx={{ color: "#6b7280" }}>
            <DriveFileRenameOutlineIcon />
          </IconButton>
          <IconButton sx={{ color: "#6b7280" }}>
            <KeyOutlinedIcon />
          </IconButton>
          <IconButton sx={{ color: "#6b7280" }}>
            <BookmarkBorderOutlinedIcon />
          </IconButton>
          <IconButton sx={{ color: "#6b7280" }}>
            <GridViewOutlinedIcon />
          </IconButton>

          {/* Notifications with tight badge */}
          <IconButton sx={{ color: "#6b7280", position: "relative" }}>
            <Badge
              badgeContent={6}
              color="error"
              anchorOrigin={{ vertical: "top", horizontal: "right" }}
              sx={{
                "& .MuiBadge-badge": {
                  fontSize: "0.65rem",
                  height: 16,
                  minWidth: 16,
                  top: 4,
                  right: 4,
                },
              }}
            >
              <NotificationsIcon />
            </Badge>
          </IconButton>
        </Box>

        {/* Profile */}
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1.5,
            paddingLeft: 2,
            borderLeft: "1px solid #e5e7eb",
          }}
        >
          <Avatar
            sx={{ width: "32px", height: "32px" }}
            src={"https://randomuser.me/api/portraits/women/32.jpg"}
          />
          <Box sx={{ display: "flex", flexDirection: "column" }}>
            <Typography sx={{ fontSize: "14px", fontWeight: 500 }}>
              Isha Kumar
            </Typography>
            <Typography sx={{ fontSize: "12px", color: "#6b7280" }}>
              Sr. Developer
            </Typography>
          </Box>
        </Box>
      </Box>
    </Box>
  );image.png
};

export default Header;