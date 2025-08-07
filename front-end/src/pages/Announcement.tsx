import {
  Box,
  Button,
  Typography,
  Grid,
  Snackbar,
  Alert,
  Card,
  CardContent,
  Avatar,
  Fab,
  Paper,
  Container,
  Chip,
  Skeleton,
} from "@mui/material";
import {
  Add as AddIcon,
  Campaign as CampaignIcon,
  Notifications as NotificationsIcon,
  TrendingUp,
  Create as CreateIcon,
} from "@mui/icons-material";
import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  getAllAnnouncements,
  createAnnounce,
  updateAnnounce,
  deleteAnnounce,
} from "../services/api";
import AnnouncementItem from "../components/announcement/Display";
import AnnouncementForm from "../components/announcement/AnnouncementForm";

type AnnouncementType = {
  _id: string;
  title: string;
  content: string;
  photo?: string;
};

export default function Announcement(): JSX.Element {
  const queryClient = useQueryClient();

  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState<AnnouncementType | null>(null);
  const [formData, setFormData] = useState({
    title: "",
    content: "",
    photo: null as File | null,
  });
  const [snackOpen, setSnackOpen] = useState(false);

  const { data, isLoading } = useQuery({
    queryKey: ["announcements"],
    queryFn: getAllAnnouncements,
  });

  const announcements: AnnouncementType[] = Array.isArray(data)
    ? data
    : data?.data || [];

  const createMutation = useMutation({
    mutationFn: async () => {
      const form = new FormData();
      form.append("title", formData.title);
      form.append("content", formData.content);
      if (formData.photo) form.append("photo", formData.photo);
      return await createAnnounce(form);
    },
    onSuccess: () => {
      queryClient.invalidateQueries(["announcements"]);
      handleClose();
      setSnackOpen(true);
    },
  });

  const updateMutation = useMutation({
    mutationFn: async () => {
      const form = new FormData();
      form.append("title", formData.title);
      form.append("content", formData.content);
      if (formData.photo) form.append("photo", formData.photo);
      return await updateAnnounce(selected?._id || "", form);
    },
    onSuccess: () => {
      queryClient.invalidateQueries(["announcements"]);
      handleClose();
      setSnackOpen(true);
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => await deleteAnnounce(id),
    onSuccess: () => {
      queryClient.invalidateQueries(["announcements"]);
      setSnackOpen(true);
    },
  });

  const handleOpen = (announcement?: AnnouncementType) => {
    if (announcement) {
      setSelected(announcement);
      setFormData({
        title: announcement.title,
        content: announcement.content,
        photo: null,
      });
    } else {
      setSelected(null);
      setFormData({ title: "", content: "", photo: null });
    }
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setSelected(null);
    setFormData({ title: "", content: "", photo: null });
  };

  const handleSubmit = () => {
    if (selected) {
      updateMutation.mutate();
    } else {
      createMutation.mutate();
    }
  };

  const LoadingSkeleton = () => (
    <Box>
      {[1, 2, 3].map((item) => (
        <Card key={item} elevation={2} sx={{ mb: 2 }}>
          <CardContent>
            <Box display="flex" alignItems="center" gap={2}>
              <Skeleton variant="circular" width={70} height={70} />
              <Box flex={1}>
                <Skeleton variant="text" width="60%" height={30} />
                <Skeleton variant="text" width="80%" height={20} />
                <Skeleton variant="text" width="40%" height={20} />
              </Box>
            </Box>
          </CardContent>
        </Card>
      ))}
    </Box>
  );

  return (
    <Box
      sx={{
        background: "linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)",
        minHeight: "100vh",
        p: { xs: 2, md: 3 },
      }}
    >
      <Container maxWidth="lg">
        {/* Header Section */}
        <Paper
          elevation={0}
          sx={{
            background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
            color: "white",
            p: 4,
            borderRadius: 3,
            mb: 4,
            position: "relative",
            overflow: "hidden",
          }}
        >
          <Box sx={{ position: "relative", zIndex: 2 }}>
            <Box display="flex" alignItems="center" mb={2}>
              <Avatar
                sx={{
                  width: 50,
                  height: 50,
                  background: "rgba(255,255,255,0.2)",
                  mr: 2,
                }}
              >
                <CampaignIcon sx={{ fontSize: 25 }} />
              </Avatar>
              <Box>
                <Typography variant="h3" fontWeight="bold" gutterBottom>
                  📢 Announcements
                </Typography>
                <Typography variant="h6" sx={{ opacity: 0.9 }}>
                  Managing all ads and news{" "}
                </Typography>
              </Box>
            </Box>

            <Box display="flex" alignItems="center" gap={2} mt={3}>
              <Chip
                icon={<TrendingUp />}
                label={`${announcements.length} ads`}
                sx={{
                  backgroundColor: "rgba(255,255,255,0.2)",
                  color: "white",
                  fontWeight: "bold",
                }}
              />
              <Chip
                icon={<NotificationsIcon />}
                label="active"
                sx={{
                  backgroundColor: "rgba(255,255,255,0.2)",
                  color: "white",
                  fontWeight: "bold",
                }}
              />
            </Box>
          </Box>

          {/* Background decoration */}
          <Box
            sx={{
              position: "absolute",
              top: -50,
              right: -50,
              width: 200,
              height: 200,
              background: "rgba(255,255,255,0.1)",
              borderRadius: "50%",
              zIndex: 1,
            }}
          />
        </Paper>

        {/* Statistics Card */}
        <Card
          elevation={3}
          sx={{
            mb: 4,
            background: "linear-gradient(135deg, #2193b0 0%, #6dd5ed 100%)",
            color: "white",
          }}
        >
          <CardContent sx={{ p: 3 }}>
            <Grid container spacing={3}>
              <Grid item xs={12} sm={4}>
                <Box textAlign="center">
                  <Typography variant="h4" fontWeight="bold">
                    {announcements.length}
                  </Typography>
                  <Typography variant="body1">Total ads</Typography>
                </Box>
              </Grid>
              <Grid item xs={12} sm={4}>
                <Box textAlign="center">
                  <Typography variant="h4" fontWeight="bold">
                    {announcements.filter((a) => a.photo).length}
                  </Typography>
                  <Typography variant="body1">By photo</Typography>
                </Box>
              </Grid>
              <Grid item xs={12} sm={4}>
                <Box textAlign="center">
                  <Typography variant="h4" fontWeight="bold">
                    {announcements.length -
                      announcements.filter((a) => a.photo).length}
                  </Typography>
                  <Typography variant="body1">Text</Typography>
                </Box>
              </Grid>
            </Grid>
          </CardContent>
        </Card>

        {/* Action Bar */}
        <Card elevation={2} sx={{ mb: 3, borderRadius: 2 }}>
          <CardContent>
            <Box
              display="flex"
              justifyContent="space-between"
              alignItems="center"
              flexWrap="wrap"
              gap={2}
            >
              <Box display="flex" alignItems="center" gap={2}>
                <Avatar
                  sx={{
                    width: 35,
                    height: 35,
                    background:
                      "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                  }}
                >
                  <NotificationsIcon />
                </Avatar>
                <Typography variant="h6" color="primary" fontWeight="bold">
                  Ads list
                </Typography>
              </Box>

              <Button
                variant="contained"
                startIcon={<AddIcon />}
                onClick={() => handleOpen()}
                sx={{
                  whiteSpace: "nowrap",
                  background:
                    "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                  boxShadow: "0 4px 15px rgba(102, 126, 234, 0.4)",
                  "&:hover": {
                    background:
                      "linear-gradient(135deg, #5a6fd8 0%, #6a4190 100%)",
                    transform: "translateY(-2px)",
                    boxShadow: "0 6px 20px rgba(102, 126, 234, 0.6)",
                  },
                  transition: "all 0.3s ease",
                }}
              >
                🆕 Create a new advertisement
              </Button>
            </Box>
          </CardContent>
        </Card>

        {/* Announcements List */}
        <Paper elevation={2} sx={{ borderRadius: 3, overflow: "hidden" }}>
          {isLoading ? (
            <Box p={3}>
              <LoadingSkeleton />
            </Box>
          ) : announcements.length === 0 ? (
            <Box textAlign="center" py={8}>
              <Avatar
                sx={{
                  width: 100,
                  height: 100,
                  background:
                    "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                  mx: "auto",
                  mb: 3,
                }}
              >
                <CampaignIcon sx={{ fontSize: 50 }} />
              </Avatar>
              <Typography variant="h5" gutterBottom color="text.secondary">
                📭 There are no ads
              </Typography>
              <Typography variant="body1" color="text.secondary" mb={3}>
                Start by creating your first advertisement
              </Typography>
              <Button
                variant="contained"
                startIcon={<CreateIcon />}
                onClick={() => handleOpen()}
                sx={{
                  background:
                    "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                }}
              >
                Create an advertisement{" "}
              </Button>
            </Box>
          ) : (
            <Box p={2}>
              {announcements.map((announcement, index) => (
                <AnnouncementItem
                  key={announcement._id}
                  announcement={announcement}
                  onEdit={() => handleOpen(announcement)}
                  onDelete={() => deleteMutation.mutate(announcement._id)}
                  isFirst={index === 0}
                />
              ))}
            </Box>
          )}
        </Paper>

        {/* Floating Action Button for Mobile */}
        <Fab
          color="primary"
          aria-label="add"
          onClick={() => handleOpen()}
          sx={{
            position: "fixed",
            bottom: 20,
            right: 20,
            background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
            boxShadow: "0 4px 20px rgba(102, 126, 234, 0.4)",
            "&:hover": {
              background: "linear-gradient(135deg, #5a6fd8 0%, #6a4190 100%)",
              transform: "scale(1.1)",
            },
            transition: "all 0.3s ease",
            display: { xs: "flex", sm: "none" },
          }}
        >
          <AddIcon />
        </Fab>

        <AnnouncementForm
          open={open}
          isEditMode={!!selected}
          formData={formData}
          setFormData={setFormData}
          onClose={handleClose}
          onSubmit={handleSubmit}
          isLoading={createMutation.isLoading || updateMutation.isLoading}
        />

        <Snackbar
          open={snackOpen}
          autoHideDuration={4000}
          onClose={() => setSnackOpen(false)}
          anchorOrigin={{ vertical: "top", horizontal: "center" }}
        >
          <Alert
            severity="success"
            sx={{
              width: "100%",
              fontWeight: "bold",
            }}
          >
            ✅ {selected ? "Created " : "Updated "} successfully!
          </Alert>
        </Snackbar>
      </Container>
    </Box>
  );
}
