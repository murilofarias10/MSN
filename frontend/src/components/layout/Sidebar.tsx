import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { FileSpreadsheet, BarChart3, CalendarClock, Download, LogOut, User, Shield, Plus, FolderOpen, Trash2 } from "lucide-react";
import { useProjectStore } from "@/stores/projectStore";
import { useAuthStore } from "@/stores/authStore";
import { usePermissions } from "@/hooks/usePermissions";
import { useMeetingFilterStore } from "@/stores/meetingFilterStore";
import { toast } from "@/hooks/use-toast";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

interface SidebarProps {
  className?: string;
}

const Sidebar = ({ className }: SidebarProps) => {
  const [isSelectProjectOpen, setIsSelectProjectOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [isCreateProjectOpen, setIsCreateProjectOpen] = useState(false);
  const [newProjectName, setNewProjectName] = useState("");
  const [newProjectDescription, setNewProjectDescription] = useState("");
  const navigate = useNavigate();
  const location = useLocation();
  const { projects, selectedProjectId, setSelectedProject, getSelectedProject, deleteProject, addProject, saveAllData } = useProjectStore();
  const { userProfile, signOut } = useAuthStore();
  const { canCreate, canDelete } = usePermissions();

  const selectedProject = getSelectedProject();

  const handleLogout = async () => {
    try {
      await signOut();
    } catch (error) {
      console.warn('Logout error (navigating anyway):', error);
    } finally {
      navigate("/login");
    }
  };

  const handleProjectChange = (projectId: string) => {
    setSelectedProject(projectId);
    setIsSelectProjectOpen(false);
  };

  const handleDeleteProject = async () => {
    if (selectedProject) {
      await deleteProject(selectedProject.id);
      await saveAllData();
      setIsDeleteDialogOpen(false);
      toast({
        title: "Project deleted",
        description: `Project "${selectedProject.name}" was deleted successfully.`,
        variant: "destructive",
      });
    }
  };

  const handleCreateProject = async () => {
    if (newProjectName.trim()) {
      const projectName = newProjectName.trim();
      await addProject({
        name: projectName,
        description: newProjectDescription.trim() || undefined,
      });
      await saveAllData();
      setNewProjectName("");
      setNewProjectDescription("");
      setIsCreateProjectOpen(false);
      toast({
        title: "Project created",
        description: `Project "${projectName}" was created successfully.`,
      });
    }
  };

  const navigationItems = [
    {
      id: "project-tracker",
      label: "ATA Module",
      icon: FileSpreadsheet,
      path: "/project-tracker",
      description: "Document control and project tracking"
    },
    {
      id: "meeting-environment",
      label: "Meeting Environment",
      icon: CalendarClock,
      path: "/meeting-environment",
      description: "History and management of recorded meetings"
    },
    {
      id: "document-monitor", 
      label: "Document Monitor",
      icon: BarChart3,
      path: "/document-monitor",
      description: "Technical document status monitoring"
    }
  ];


  return (
    <div className={cn(
      "flex flex-col h-screen bg-card border-r border-border w-16",
      className
    )}>
      {/* Project Actions - More space now that logo is removed */}
      <div className="p-3 border-b border-border space-y-3">
        <TooltipProvider>
          {/* Create Project — super_admin only */}
          {canCreate && (
            <Tooltip delayDuration={300}>
              <TooltipTrigger asChild>
                <Button
                  variant="ghost"
                  size="sm"
                  className="w-full h-12 px-2 py-3 justify-center hover:bg-primary/10 transition-all"
                  onClick={() => setIsCreateProjectOpen(true)}
                >
                  <Plus className="h-6 w-6 text-primary" />
                </Button>
              </TooltipTrigger>
              <TooltipContent side="right">
                <p className="font-medium">Create New Project</p>
                <p className="text-xs text-muted-foreground mt-1">Add a new project</p>
              </TooltipContent>
            </Tooltip>
          )}

          {/* Select Project — all roles */}
          <Tooltip delayDuration={300}>
            <TooltipTrigger asChild>
              <Button
                variant="ghost"
                size="sm"
                className="w-full h-12 px-2 py-3 justify-center hover:bg-blue-500/10 transition-all"
                onClick={() => setIsSelectProjectOpen(true)}
              >
                <FolderOpen className="h-6 w-6 text-blue-500" />
              </Button>
            </TooltipTrigger>
            <TooltipContent side="right">
                <p className="font-medium">Select Project</p>
                <p className="text-xs text-muted-foreground mt-1">
                  {selectedProject ? selectedProject.name : 'No project selected'}
                </p>
            </TooltipContent>
          </Tooltip>

          {/* Delete Project — super_admin only */}
          {canDelete && (
            <Tooltip delayDuration={300}>
              <TooltipTrigger asChild>
                <Button
                  variant="ghost"
                  size="sm"
                  className="w-full h-12 px-2 py-3 justify-center hover:bg-destructive/10 transition-all"
                  onClick={() => setIsDeleteDialogOpen(true)}
                  disabled={!selectedProject}
                >
                  <Trash2 className="h-6 w-6 text-destructive" />
                </Button>
              </TooltipTrigger>
              <TooltipContent side="right">
                <p className="font-medium">Delete Project</p>
                <p className="text-xs text-muted-foreground mt-1">
                  {selectedProject ? `Delete ${selectedProject.name}` : 'No project selected'}
                </p>
              </TooltipContent>
            </Tooltip>
          )}
        </TooltipProvider>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-2 space-y-2">
        <TooltipProvider>
          {navigationItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            
            return (
              <Tooltip key={item.id} delayDuration={300}>
                <TooltipTrigger asChild>
                  <Button
                    variant={isActive ? "default" : "ghost"}
                    className="w-full px-2 py-3 justify-center h-auto"
                    onClick={() => navigate(item.path)}
                  >
                    <Icon className="h-5 w-5" />
                  </Button>
                </TooltipTrigger>
                <TooltipContent side="right" className="max-w-[200px]">
                  <p className="font-medium">{item.label}</p>
                  <p className="text-xs text-muted-foreground mt-1">{item.description}</p>
                </TooltipContent>
              </Tooltip>
            );
          })}
        </TooltipProvider>
      </nav>

      {/* User Info & Logout */}
      {userProfile && (
        <div className="p-2 border-t border-border space-y-2">
          <TooltipProvider>
            {/* User Info Icon */}
            <Tooltip delayDuration={300}>
              <TooltipTrigger asChild>
                <div className="h-10 w-10 mx-auto rounded-full bg-primary/10 flex items-center justify-center cursor-pointer hover:bg-primary/20 transition-colors">
                  {userProfile.role === 'super_admin' ? (
                    <Shield className="h-5 w-5 text-primary" />
                  ) : (
                    <User className="h-5 w-5 text-primary" />
                  )}
                </div>
              </TooltipTrigger>
              <TooltipContent side="right">
                <p className="font-medium">{userProfile.full_name || userProfile.email}</p>
                <p className="text-xs text-muted-foreground mt-1">
                  {userProfile.role === 'super_admin' ? 'Super Admin' : 'Viewer'}
                </p>
              </TooltipContent>
            </Tooltip>

            {/* Logout Button */}
            <Tooltip delayDuration={300}>
              <TooltipTrigger asChild>
                <Button
                  variant="outline"
                  className="w-full px-2 py-3 justify-center text-destructive hover:text-destructive hover:bg-destructive/10"
                  onClick={handleLogout}
                >
                  <LogOut className="h-4 w-4" />
                </Button>
              </TooltipTrigger>
              <TooltipContent side="right">
                <p className="font-medium">Sign out</p>
                <p className="text-xs text-muted-foreground mt-1">Log out of your account</p>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        </div>
      )}
      
      {/* Project Selector Dialog */}
      <Dialog open={isSelectProjectOpen} onOpenChange={setIsSelectProjectOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Select Project</DialogTitle>
            <DialogDescription>
              Choose a project to view and manage its documents and meetings.
            </DialogDescription>
          </DialogHeader>
          <div className="py-4">
            <Select value={selectedProjectId || ""} onValueChange={handleProjectChange}>
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Select a project" />
              </SelectTrigger>
              <SelectContent className="z-[10000]">
                {projects.map((project) => (
                  <SelectItem key={project.id} value={project.id}>
                    {project.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsSelectProjectOpen(false)}>
              Cancel
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Project Confirmation Dialog */}
      <AlertDialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Project</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete project <strong>{selectedProject?.name}</strong>?
              This action cannot be undone and all associated documents will be permanently deleted.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDeleteProject}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Create Project Dialog */}
      <Dialog open={isCreateProjectOpen} onOpenChange={setIsCreateProjectOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Create New Project</DialogTitle>
            <DialogDescription>
              Add a new project to organize your documents and meeting minutes.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="project-name">Project Name *</Label>
              <Input
                id="project-name"
                placeholder="e.g. KUBIK-2026"
                value={newProjectName}
                onChange={(e) => setNewProjectName(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && newProjectName.trim()) {
                    handleCreateProject();
                  }
                }}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="project-description">Description (Optional)</Label>
              <Textarea
                id="project-description"
                placeholder="Describe the project..."
                value={newProjectDescription}
                onChange={(e) => setNewProjectDescription(e.target.value)}
                rows={3}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsCreateProjectOpen(false)}>
              Cancel
            </Button>
            <Button 
              onClick={handleCreateProject}
              disabled={!newProjectName.trim()}
            >
              Create Project
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Sidebar;
