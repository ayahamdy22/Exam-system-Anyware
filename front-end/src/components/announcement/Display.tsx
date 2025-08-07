import {
  Box,
  Typography,
  IconButton,
  useMediaQuery,
  Card,
  CardContent,
  Avatar,
  Chip,
  Tooltip,
} from "@mui/material";
import {
  Edit as EditIcon,
  Delete as DeleteIcon,
  Campaign as CampaignIcon,
} from "@mui/icons-material";
import { useTheme } from "@mui/material/styles";

type Props = {
  announcement: {
    _id: string;
    title: string;
    content: string;
    photo?: string;
  };
  onEdit: () => void;
  onDelete: () => void;
  isFirst?: boolean;
};

export default function AnnouncementItem({
  announcement,
  onEdit,
  onDelete,
  isFirst = false,
}: Props): JSX.Element {
  const theme = useTheme();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down("sm"));

  return (
    <Card
      elevation={isFirst ? 4 : 2}
      sx={{
        mb: 2,
        transition: "all 0.3s ease-in-out",
        "&:hover": {
          transform: "translateY(-4px)",
          boxShadow: "0 8px 30px rgba(0,0,0,0.12)",
        },
        border: isFirst ? "2px solid #667eea" : "1px solid #e0e0e0",
        borderRadius: 3,
        position: "relative",
        overflow: "hidden",
        background: isFirst
          ? "linear-gradient(135deg, rgba(102, 126, 234, 0.05) 0%, rgba(118, 75, 162, 0.05) 100%)"
          : "white",
      }}
    >
      <CardContent sx={{ p: 3 }}>
        {/* New Badge for First Item */}
        {isFirst && (
          <Typography
            variant="caption"
            sx={{
              color: "#667eea",
              fontWeight: "bold",
              mb: 1,
              display: "inline-block",
            }}
          >
            🆕 New
          </Typography>
        )}

        <Box
          display="flex"
          flexDirection={isSmallScreen ? "column" : "row"}
          alignItems={isSmallScreen ? "flex-start" : "center"}
          gap={3}
        >
          {/* Image/Icon Section */}
          <Box
            sx={{
              position: "relative",
              alignSelf: isSmallScreen ? "center" : "flex-start",
            }}
          >
            {announcement.photo ? (
              <Box
                component="img"
                src={`http://localhost:3000${announcement.photo}`}
                alt="announcement"
                sx={{
                  width: 80,
                  height: 80,
                  objectFit: "cover",
                  borderRadius: 50,
                  border: "3px solid #f0f0f0",
                  boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                }}
              />
            ) : (
              <Avatar
                sx={{
                  width: 80,
                  height: 80,
                  background:
                    "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                  border: "3px solid #f0f0f0",
                  boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                }}
              >
                <CampaignIcon sx={{ fontSize: 35 }} />
              </Avatar>
            )}
          </Box>

          {/* Content Section */}
          <Box
            flex={1}
            sx={{
              textAlign: isSmallScreen ? "center" : "right",
              minHeight: 80,
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
            }}
          >
            <Typography
              variant="h6"
              fontWeight="bold"
              gutterBottom
              sx={{
                color: "#333",
                lineHeight: 1.3,
                display: "-webkit-box",
                WebkitLineClamp: 2,
                WebkitBoxOrient: "vertical",
                overflow: "hidden",
              }}
            >
              {announcement.title}
            </Typography>

            <Typography
              variant="body1"
              color="text.secondary"
              sx={{
                lineHeight: 1.6,
                display: "-webkit-box",
                WebkitLineClamp: 3,
                WebkitBoxOrient: "vertical",
                overflow: "hidden",
                mb: 2,
              }}
            >
              {announcement.content}
            </Typography>
          </Box>

          {/* Actions Section */}
          <Box
            sx={{
              display: "flex",
              flexDirection: isSmallScreen ? "row" : "column",
              gap: 1,
              alignSelf: isSmallScreen ? "center" : "flex-start",
            }}
          >
            <Tooltip title="Edit" arrow>
              <IconButton
                onClick={onEdit}
                sx={{
                  background:
                    "linear-gradient(135deg, #2196f3 0%, #21cbf3 100%)",
                  color: "white",
                  width: 45,
                  height: 45,
                  "&:hover": {
                    background:
                      "linear-gradient(135deg, #1976d2 0%, #1ba3d3 100%)",
                    transform: "scale(1.1)",
                  },
                  transition: "all 0.3s ease",
                  boxShadow: "0 3px 10px rgba(33, 150, 243, 0.3)",
                }}
              >
                <EditIcon sx={{ fontSize: 20 }} />
              </IconButton>
            </Tooltip>

            <Tooltip title="Delete" arrow>
              <IconButton
                onClick={onDelete}
                sx={{
                  background:
                    "linear-gradient(135deg, #f44336 0%, #ff6b6b 100%)",
                  color: "white",
                  width: 45,
                  height: 45,
                  "&:hover": {
                    background:
                      "linear-gradient(135deg, #d32f2f 0%, #e53935 100%)",
                    transform: "scale(1.1)",
                  },
                  transition: "all 0.3s ease",
                  boxShadow: "0 3px 10px rgba(244, 67, 54, 0.3)",
                }}
              >
                <DeleteIcon sx={{ fontSize: 20 }} />
              </IconButton>
            </Tooltip>
          </Box>
        </Box>
      </CardContent>
    </Card>
  );
}
