
import { useState } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  Box,
  Typography,
  Autocomplete,
  Avatar,
  Divider,
  Stack,
} from "@mui/material";
import type { ChatUser } from "../../../types/chat";

interface ScheduleMeetingProps {
  open: boolean;
  onClose: () => void;
  employees: ChatUser[];
}

const ScheduleMeeting = ({
  open,
  onClose,
  employees,
}: ScheduleMeetingProps) => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [startDate, setStartDate] = useState("");
  const [selectedEmployees, setSelectedEmployees] = useState<ChatUser[]>([]);

  const handleSchedule = () => {
    console.log({
      title,
      description,
      startDate,
      participants: selectedEmployees,
    });

    onClose();
  };

  const getInitials = (name: string) =>
    name
      .split(" ")
      .slice(0, 2)
      .map((word) => word[0])
      .join("")
      .toUpperCase();

  return (
   <Dialog
  open={open}
  onClose={onClose}
  maxWidth="sm"
  fullWidth
  sx={{
    "& .MuiDialog-paper": {
      borderRadius: "16px",
      overflow: "visible",
      boxShadow: "0 20px 60px rgba(15, 23, 42, 0.18)",
    },
  }}
>
      {/* Header */}
      <DialogTitle sx={{ px: 3, pt: 3, pb: 2 }}>
        <Typography
          sx={{
            fontSize: 21,
            fontWeight: 700,
            color: "#172554",
          }}
        >
          Schedule a meeting
        </Typography>

        <Typography
          sx={{
            fontSize: 13,
            color: "#64748b",
            mt: 0.5,
          }}
        >
          Create a meeting and invite your team members
        </Typography>
      </DialogTitle>

      <Divider sx={{ borderColor: "#e8edf5" }} />

      {/* Form */}
      <DialogContent
        sx={{
          px: 3,
          py: 3,
          overflow: "visible",
        }}
      >
        <Stack spacing={2.5}>

          {/* Meeting Title */}
          <Box>
            <Typography
              sx={{
                fontSize: 13,
                fontWeight: 600,
                color: "#334155",
                mb: 0.8,
              }}
            >
              Meeting title
            </Typography>

            <TextField
              fullWidth
              size="small"
              placeholder="Enter meeting title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              sx={{
                "& .MuiOutlinedInput-root": {
                  borderRadius: "9px",
                  backgroundColor: "#f8fafc",
                  fontSize: 13,
                  "& fieldset": {
                    borderColor: "#dbe3ee",
                  },
                  "&:hover fieldset": {
                    borderColor: "#94a3b8",
                  },
                  "&.Mui-focused fieldset": {
                    borderColor: "#2563eb",
                  },
                },
              }}
            />
          </Box>

          {/* Description */}
          <Box>
            <Typography
              sx={{
                fontSize: 13,
                fontWeight: 600,
                color: "#334155",
                mb: 0.8,
              }}
            >
              Description
              <Typography
                component="span"
                sx={{
                  fontSize: 11,
                  color: "#94a3b8",
                  ml: 0.7,
                }}
              >
                (Optional)
              </Typography>
            </Typography>

            <TextField
              fullWidth
              multiline
              rows={3}
              placeholder="Add meeting details..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              sx={{
                "& .MuiOutlinedInput-root": {
                  borderRadius: "9px",
                  backgroundColor: "#f8fafc",
                  fontSize: 13,
                  "& fieldset": {
                    borderColor: "#dbe3ee",
                  },
                  "&:hover fieldset": {
                    borderColor: "#94a3b8",
                  },
                  "&.Mui-focused fieldset": {
                    borderColor: "#2563eb",
                  },
                },
              }}
            />
          </Box>

          {/* Date and Time */}
          <Box>
            <Typography
              sx={{
                fontSize: 13,
                fontWeight: 600,
                color: "#334155",
                mb: 0.8,
              }}
            >
              Start date and time
            </Typography>

            <TextField
              fullWidth
              size="small"
              type="datetime-local"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              slotProps={{
                inputLabel: { shrink: true },
              }}
              sx={{
                "& .MuiOutlinedInput-root": {
                  borderRadius: "9px",
                  backgroundColor: "#f8fafc",
                  fontSize: 13,
                  "& fieldset": {
                    borderColor: "#dbe3ee",
                  },
                  "&:hover fieldset": {
                    borderColor: "#94a3b8",
                  },
                  "&.Mui-focused fieldset": {
                    borderColor: "#2563eb",
                  },
                },
              }}
            />
          </Box>

          {/* Participants */}
          <Box>
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                mb: 1,
              }}
            >
              <Typography
                sx={{
                  fontSize: 13,
                  fontWeight: 600,
                  color: "#334155",
                }}
              >
                Invite participants
              </Typography>

              <Typography
                sx={{
                  fontSize: 11,
                  color: "#64748b",
                }}
              >
                {selectedEmployees.length} selected
              </Typography>
            </Box>

            <Autocomplete
              multiple
              disableCloseOnSelect
              options={employees}
              value={selectedEmployees}
              onChange={(_, newValue) =>
                setSelectedEmployees(newValue)
              }
              getOptionLabel={(option) => option.name}
              isOptionEqualToValue={(option, value) =>
                option.id === value.id
              }
              renderInput={(params) => (
                <TextField
                  {...params}
                  size="small"
                  placeholder="Search employee name..."
                  sx={{
                    "& .MuiOutlinedInput-root": {
                      borderRadius: "9px",
                      backgroundColor: "#f8fafc",
                      fontSize: 13,
                      "& fieldset": {
                        borderColor: "#dbe3ee",
                      },
                      "&:hover fieldset": {
                        borderColor: "#94a3b8",
                      },
                      "&.Mui-focused fieldset": {
                        borderColor: "#2563eb",
                      },
                    },
                  }}
                />
              )}
              renderOption={(props, option) => (
                <li {...props}>
                  <Avatar
                    sx={{
                      width: 34,
                      height: 34,
                      mr: 1.5,
                      fontSize: 12,
                      fontWeight: 600,
                      bgcolor: "#dbeafe",
                      color: "#1d4ed8",
                    }}
                  >
                    {getInitials(option.name)}
                  </Avatar>

                  <Box>
                    <Typography
                      sx={{
                        fontSize: 13,
                        fontWeight: 600,
                        color: "#334155",
                      }}
                    >
                      {option.name}
                    </Typography>

                    <Typography
                      sx={{
                        fontSize: 11,
                        color: "#94a3b8",
                      }}
                    >
                      {option.category}
                    </Typography>
                  </Box>
                </li>
              )}
              sx={{
                "& .MuiAutocomplete-option": {
                  py: 1,
                },
              }}
            />

            {/* Selected Employees */}
            {selectedEmployees.length > 0 && (
              <Box
                sx={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: 1,
                  mt: 1.5,
                }}
              >
                {selectedEmployees.map((employee) => (
                  <Box
                    key={employee.id}
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      gap: 0.7,
                      border: "1px solid #bfdbfe",
                      backgroundColor: "#eff6ff",
                      borderRadius: "20px",
                      py: 0.5,
                      pl: 0.7,
                      pr: 1,
                    }}
                  >
                    <Avatar
                      sx={{
                        width: 23,
                        height: 23,
                        fontSize: 10,
                        bgcolor: "#dbeafe",
                        color: "#1d4ed8",
                      }}
                    >
                      {getInitials(employee.name)}
                    </Avatar>

                    <Typography
                      sx={{
                        fontSize: 11,
                        fontWeight: 500,
                        color: "#1e40af",
                      }}
                    >
                      {employee.name}
                    </Typography>

                    <Box
                      component="span"
                      onClick={() =>
                        setSelectedEmployees((prev) =>
                          prev.filter((item) => item.id !== employee.id)
                        )
                      }
                      sx={{
                        cursor: "pointer",
                        fontSize: 15,
                        color: "#64748b",
                        ml: 0.3,
                        lineHeight: 1,
                      }}
                    >
                      ×
                    </Box>
                  </Box>
                ))}
              </Box>
            )}
          </Box>
        </Stack>
      </DialogContent>

      <Divider sx={{ borderColor: "#e8edf5" }} />

      {/* Footer */}
      <DialogActions
        sx={{
          px: 3,
          py: 2,
          gap: 1,
        }}
      >
        <Button
          onClick={onClose}
          sx={{
            color: "#64748b",
            textTransform: "none",
            fontWeight: 600,
            borderRadius: "8px",
            px: 2.5,
            "&:hover": {
              backgroundColor: "#f1f5f9",
            },
          }}
        >
          Cancel
        </Button>

        <Button
          variant="contained"
          onClick={handleSchedule}
          disabled={
            !title.trim() ||
            !startDate ||
            selectedEmployees.length === 0
          }
          sx={{
            textTransform: "none",
            fontWeight: 600,
            borderRadius: "8px",
            px: 2.5,
            py: 1,
            backgroundColor: "#2563eb",
            boxShadow: "none",
            "&:hover": {
              backgroundColor: "#1d4ed8",
              boxShadow: "none",
            },
            "&.Mui-disabled": {
              backgroundColor: "#e2e8f0",
              color: "#94a3b8",
            },
          }}
        >
          Schedule meeting
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default ScheduleMeeting;
