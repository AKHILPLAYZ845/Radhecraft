import { useState } from "react";
import { motion } from "motion/react";
import { 
  LayoutDashboard, 
  Users, 
  ShoppingCart, 
  Server, 
  Settings, 
  LogOut,
  TrendingUp,
  Activity,
  CheckCircle,
  AlertTriangle,
  DollarSign,
  UserCheck,
  MessageSquare,
  CreditCard,
  Mail,
  Bell,
  Send,
  Clock,
  Eye,
  Check,
  User
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { Separator } from "../components/ui/separator";
import { Input } from "../components/ui/input";
import { Textarea } from "../components/ui/textarea";
import { Label } from "../components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";
import { useChat } from "../components/ChatContext";
import { getAllPendingPayments, confirmPayment } from "../components/QRPaymentModal";
import { getAllSalesMessages } from "../components/ContactSalesModal";
import { useNotifications } from "../components/NotificationContext";
import { getAllUsers } from "../components/AuthContext";

interface AdminProps {
  onNavigate: (page: string) => void;
  onLogout: () => void;
}

export function Admin({ onNavigate, onLogout }: AdminProps) {
  const [activeSection, setActiveSection] = useState("dashboard");
  const [chatMessage, setChatMessage] = useState("");
  const [notificationForm, setNotificationForm] = useState({
    title: "",
    message: "",
    type: "info" as "info" | "success" | "warning" | "error",
    userId: "" // empty means global notification
  });

  const { chatSessions, selectedSession, selectSession, sendAdminMessage } = useChat();
  const { sendNotification } = useNotifications();
  const pendingPayments = getAllPendingPayments();
  const salesMessages = getAllSalesMessages();
  const allUsers = getAllUsers();

  const sidebarItems = [
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { id: "support", label: "Support Chat", icon: MessageSquare },
    { id: "payments", label: "Pending Payments", icon: CreditCard },
    { id: "sales", label: "Sales Messages", icon: Mail },
    { id: "notifications", label: "Send Notifications", icon: Bell },
    { id: "users", label: "Users", icon: Users },
    { id: "settings", label: "Settings", icon: Settings },
  ];

  const stats = [
    {
      title: "Total Users",
      value: "124",
      change: "+12%",
      trend: "up",
      icon: Users,
      color: "neon-blue"
    },
    {
      title: "Active Subscriptions",
      value: "58",
      change: "+8%",
      trend: "up",
      icon: UserCheck,
      color: "neon-purple"
    },
    {
      title: "Pending Orders",
      value: "3",
      change: "-2",
      trend: "down",
      icon: AlertTriangle,
      color: "neon-pink"
    },
    {
      title: "Total Revenue",
      value: "₹85,300",
      change: "+15%",
      trend: "up",
      icon: DollarSign,
      color: "neon-lime"
    }
  ];

  const recentOrders = [
    { id: "#ORD-001", user: "Arjun Sharma", plan: "Diamond Plan", amount: "₹2,499", status: "completed" },
    { id: "#ORD-002", user: "Priya Patel", plan: "VPS Pro", amount: "₹1,999", status: "pending" },
    { id: "#ORD-003", user: "Raj Kumar", plan: "Emerald Plan", amount: "₹1,599", status: "completed" },
    { id: "#ORD-004", user: "Sneha Gupta", plan: "Bot Hosting", amount: "₹799", status: "processing" },
    { id: "#ORD-005", user: "Vikram Singh", plan: "Ruby Plan", amount: "₹1,199", status: "completed" }
  ];

  const renderDashboard = () => (
    <div className="space-y-6">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <Card className={`glass border-${stat.color}/30 hover-glow`}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">{stat.title}</p>
                    <p className="text-2xl mt-1">{stat.value}</p>
                    <div className="flex items-center mt-2">
                      <TrendingUp className={`w-4 h-4 mr-1 ${stat.trend === 'up' ? 'text-neon-lime' : 'text-neon-pink'}`} />
                      <span className={`text-sm ${stat.trend === 'up' ? 'text-neon-lime' : 'text-neon-pink'}`}>
                        {stat.change}
                      </span>
                    </div>
                  </div>
                  <div className={`w-12 h-12 bg-${stat.color}/20 rounded-lg flex items-center justify-center`}>
                    <stat.icon className={`w-6 h-6 text-${stat.color}`} />
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* System Status */}
      <Card className="glass border-neon-lime/30">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Activity className="w-5 h-5 text-neon-lime" />
            <span>System Status</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center space-x-3">
            <div className="w-3 h-3 bg-neon-lime rounded-full animate-pulse"></div>
            <span className="text-neon-lime">All Systems Operational</span>
            <Badge variant="outline" className="border-neon-lime/30 text-neon-lime">
              Online
            </Badge>
          </div>
        </CardContent>
      </Card>

      {/* Recent Orders */}
      <Card className="glass border-neon-blue/30">
        <CardHeader>
          <CardTitle>Recent Orders</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {recentOrders.map((order, index) => (
              <motion.div
                key={order.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="flex items-center justify-between p-4 bg-bg-secondary/50 rounded-lg border border-neon-blue/20"
              >
                <div className="flex-1">
                  <div className="flex items-center space-x-3">
                    <span className="text-neon-blue">{order.id}</span>
                    <span className="text-muted-foreground">•</span>
                    <span>{order.user}</span>
                  </div>
                  <p className="text-sm text-muted-foreground mt-1">{order.plan}</p>
                </div>
                <div className="flex items-center space-x-4">
                  <span className="font-medium">{order.amount}</span>
                  <Badge 
                    variant={order.status === 'completed' ? 'default' : 'outline'}
                    className={
                      order.status === 'completed' 
                        ? 'bg-neon-lime/20 text-neon-lime border-neon-lime/30' 
                        : order.status === 'pending'
                        ? 'border-neon-pink/30 text-neon-pink'
                        : 'border-neon-purple/30 text-neon-purple'
                    }
                  >
                    {order.status}
                  </Badge>
                </div>
              </motion.div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const renderSupportChat = () => (
    <div className="space-y-6">
      <Card className="glass border-neon-blue/30">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <MessageSquare className="w-5 h-5 text-neon-blue" />
            <span>Support Chat Management</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Customer List */}
            <div className="lg:col-span-1">
              <h3 className="text-lg font-medium mb-4">Customers</h3>
              <div className="space-y-2 max-h-96 overflow-y-auto">
                {chatSessions.length === 0 ? (
                  <p className="text-gray-400 text-sm">No chat sessions yet</p>
                ) : (
                  chatSessions.map((session) => (
                    <motion.button
                      key={session.userId}
                      onClick={() => selectSession(session.userId)}
                      className={`w-full p-3 rounded-lg border transition-all text-left ${
                        selectedSession === session.userId
                          ? 'bg-neon-blue/20 border-neon-blue/40'
                          : 'bg-bg-tertiary/50 border-glass-border hover:border-neon-blue/30'
                      }`}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-white font-medium">
                            {session.displayName} ({session.username})
                          </p>
                          <p className="text-xs text-gray-400 truncate">
                            {session.lastMessage?.message || 'No messages'}
                          </p>
                        </div>
                        {session.unreadCount > 0 && (
                          <Badge className="bg-neon-pink">
                            {session.unreadCount}
                          </Badge>
                        )}
                      </div>
                    </motion.button>
                  ))
                )}
              </div>
            </div>

            {/* Chat Interface */}
            <div className="lg:col-span-2">
              {selectedSession ? (
                <div className="border border-glass-border rounded-lg bg-bg-tertiary/30">
                  <div className="p-4 border-b border-glass-border">
                    <h3 className="font-medium">
                      {chatSessions.find(s => s.userId === selectedSession)?.displayName} 
                      ({chatSessions.find(s => s.userId === selectedSession)?.username})
                    </h3>
                  </div>
                  
                  {/* Messages */}
                  <div className="h-64 p-4 overflow-y-auto space-y-3">
                    {(chatSessions.find(s => s.userId === selectedSession)?.messages || []).map((msg) => (
                      <div
                        key={msg.id}
                        className={`flex ${msg.isAdmin ? 'justify-end' : 'justify-start'}`}
                      >
                        <div
                          className={`max-w-[80%] rounded-lg px-3 py-2 ${
                            msg.isAdmin
                              ? 'bg-neon-blue text-black'
                              : 'bg-bg-secondary text-white'
                          }`}
                        >
                          <div className="flex items-center space-x-1 mb-1">
                            <User className="w-3 h-3" />
                            <span className="text-xs opacity-70">
                              {msg.displayName}
                            </span>
                          </div>
                          <p className="text-sm">{msg.message}</p>
                          <span className="text-xs opacity-70">
                            {new Date(msg.timestamp).toLocaleTimeString()}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Message Input */}
                  <div className="p-4 border-t border-glass-border">
                    <div className="flex space-x-2">
                      <Input
                        value={chatMessage}
                        onChange={(e) => setChatMessage(e.target.value)}
                        placeholder="Type your response..."
                        className="flex-1 bg-input-background border-glass-border"
                        onKeyPress={(e) => {
                          if (e.key === 'Enter' && chatMessage.trim()) {
                            sendAdminMessage(selectedSession, chatMessage);
                            setChatMessage("");
                          }
                        }}
                      />
                      <Button
                        onClick={() => {
                          if (chatMessage.trim()) {
                            sendAdminMessage(selectedSession, chatMessage);
                            setChatMessage("");
                          }
                        }}
                        disabled={!chatMessage.trim()}
                        className="bg-neon-blue hover:bg-neon-blue/80 text-black"
                      >
                        <Send className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="border border-glass-border rounded-lg bg-bg-tertiary/30 h-80 flex items-center justify-center">
                  <p className="text-gray-400">Select a customer to view chat history</p>
                </div>
              )}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const renderPendingPayments = () => (
    <div className="space-y-6">
      <Card className="glass border-neon-purple/30">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <CreditCard className="w-5 h-5 text-neon-purple" />
            <span>Pending Payments</span>
            <Badge className="bg-neon-pink">{pendingPayments.filter(p => p.status === 'pending').length}</Badge>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {pendingPayments.length === 0 ? (
              <p className="text-gray-400 text-center py-8">No pending payments</p>
            ) : (
              pendingPayments.map((payment) => (
                <motion.div
                  key={payment.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-4 bg-bg-secondary/50 rounded-lg border border-neon-purple/20"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-2">
                        <h4 className="font-medium">
                          {payment.displayName} ({payment.username})
                        </h4>
                        <Badge
                          className={
                            payment.status === 'pending'
                              ? 'bg-yellow-500/20 text-yellow-500'
                              : payment.status === 'confirmed'
                              ? 'bg-green-500/20 text-green-500'
                              : 'bg-red-500/20 text-red-500'
                          }
                        >
                          {payment.status}
                        </Badge>
                      </div>
                      <p className="text-sm text-gray-400 mb-1">{payment.email}</p>
                      <p className="text-sm text-gray-400 mb-3">
                        Payment Method: {payment.paymentMethod}
                      </p>
                      
                      <div className="bg-bg-tertiary/50 p-3 rounded-lg mb-3">
                        <p className="text-sm font-medium mb-2">Items:</p>
                        {payment.items.map((item, index) => (
                          <div key={index} className="flex justify-between text-sm">
                            <span>{item.name} × {item.quantity}</span>
                            <span>₹{(item.price * item.quantity).toFixed(2)}</span>
                          </div>
                        ))}
                        <div className="border-t border-glass-border pt-2 mt-2">
                          <div className="flex justify-between font-medium">
                            <span>Total</span>
                            <span>₹{payment.total.toFixed(2)}</span>
                          </div>
                        </div>
                      </div>
                      
                      <p className="text-xs text-gray-500">
                        {new Date(payment.timestamp).toLocaleString()}
                      </p>
                    </div>
                    
                    <div className="ml-4">
                      {payment.status === 'pending' && (
                        <Button
                          onClick={() => {
                            const success = confirmPayment(payment.id);
                            if (success) {
                              // In a real app, this would trigger a re-render
                              window.location.reload();
                            }
                          }}
                          className="bg-green-500 hover:bg-green-600 text-white"
                        >
                          <Check className="w-4 h-4 mr-2" />
                          Confirm Payment
                        </Button>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const renderSalesMessages = () => (
    <div className="space-y-6">
      <Card className="glass border-neon-lime/30">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Mail className="w-5 h-5 text-neon-lime" />
            <span>Sales Messages</span>
            <Badge className="bg-neon-blue">{salesMessages.length}</Badge>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {salesMessages.length === 0 ? (
              <p className="text-gray-400 text-center py-8">No sales messages</p>
            ) : (
              salesMessages.map((message) => (
                <motion.div
                  key={message.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-4 bg-bg-secondary/50 rounded-lg border border-neon-lime/20"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-2">
                        <h4 className="font-medium">{message.username}</h4>
                        <Badge
                          className={
                            message.status === 'pending'
                              ? 'bg-yellow-500/20 text-yellow-500'
                              : 'bg-green-500/20 text-green-500'
                          }
                        >
                          {message.status}
                        </Badge>
                      </div>
                      <p className="text-sm text-gray-400 mb-3">{message.email}</p>
                      <div className="bg-bg-tertiary/50 p-3 rounded-lg mb-3">
                        <p className="text-sm">{message.message}</p>
                      </div>
                      <p className="text-xs text-gray-500">
                        {new Date(message.timestamp).toLocaleString()}
                      </p>
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      className="border-neon-lime/30 text-neon-lime hover:bg-neon-lime/10"
                    >
                      <Eye className="w-4 h-4 mr-2" />
                      Reply
                    </Button>
                  </div>
                </motion.div>
              ))
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const renderNotifications = () => (
    <div className="space-y-6">
      <Card className="glass border-neon-pink/30">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Bell className="w-5 h-5 text-neon-pink" />
            <span>Send Notifications</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (notificationForm.title && notificationForm.message) {
                sendNotification({
                  title: notificationForm.title,
                  message: notificationForm.message,
                  type: notificationForm.type,
                  userId: notificationForm.userId || undefined
                });
                setNotificationForm({
                  title: "",
                  message: "",
                  type: "info",
                  userId: ""
                });
              }
            }}
            className="space-y-4"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="notif-title">Title</Label>
                <Input
                  id="notif-title"
                  value={notificationForm.title}
                  onChange={(e) => setNotificationForm(prev => ({ ...prev, title: e.target.value }))}
                  placeholder="Notification title"
                  className="bg-input-background border-glass-border"
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="notif-type">Type</Label>
                <Select
                  value={notificationForm.type}
                  onValueChange={(value: any) => setNotificationForm(prev => ({ ...prev, type: value }))}
                >
                  <SelectTrigger className="bg-input-background border-glass-border">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="info">Info</SelectItem>
                    <SelectItem value="success">Success</SelectItem>
                    <SelectItem value="warning">Warning</SelectItem>
                    <SelectItem value="error">Error</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="notif-user">Send to User (optional)</Label>
              <Select
                value={notificationForm.userId}
                onValueChange={(value) => setNotificationForm(prev => ({ ...prev, userId: value }))}
              >
                <SelectTrigger className="bg-input-background border-glass-border">
                  <SelectValue placeholder="Select user or leave empty for global notification" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="">All Users (Global)</SelectItem>
                  {allUsers.map((user) => (
                    <SelectItem key={user.id} value={user.id}>
                      {user.displayName} ({user.username})
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="notif-message">Message</Label>
              <Textarea
                id="notif-message"
                value={notificationForm.message}
                onChange={(e) => setNotificationForm(prev => ({ ...prev, message: e.target.value }))}
                placeholder="Enter your notification message..."
                className="bg-input-background border-glass-border min-h-[100px]"
              />
            </div>

            <Button
              type="submit"
              disabled={!notificationForm.title || !notificationForm.message}
              className="bg-neon-pink hover:bg-neon-pink/80 text-white"
            >
              <Send className="w-4 h-4 mr-2" />
              Send Notification
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );

  const renderUsers = () => (
    <div className="space-y-6">
      <Card className="glass border-neon-purple/30">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Users className="w-5 h-5 text-neon-purple" />
            <span>Registered Users</span>
            <Badge className="bg-neon-blue">{allUsers.length}</Badge>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {allUsers.map((user) => (
              <motion.div
                key={user.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-4 bg-bg-secondary/50 rounded-lg border border-neon-purple/20"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium">
                      {user.displayName} ({user.username})
                    </h4>
                    <p className="text-sm text-gray-400">{user.email}</p>
                    <p className="text-xs text-gray-500 mt-1">
                      Joined: {new Date(user.joinedAt).toLocaleDateString()}
                    </p>
                  </div>
                  <Badge className="bg-green-500/20 text-green-500">
                    Active
                  </Badge>
                </div>
              </motion.div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const renderOrders = () => (
    <Card className="glass border-neon-pink/30">
      <CardHeader>
        <CardTitle>Order Management</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {recentOrders.map((order, index) => (
            <div key={order.id} className="p-4 bg-bg-secondary/50 rounded-lg border border-neon-pink/20">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-medium">{order.id}</h4>
                  <p className="text-sm text-muted-foreground">{order.user} • {order.plan}</p>
                </div>
                <div className="text-right">
                  <p className="font-medium">{order.amount}</p>
                  <Badge variant="outline" className="mt-1">
                    {order.status}
                  </Badge>
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );

  const renderHosting = () => (
    <Card className="glass border-neon-lime/30">
      <CardHeader>
        <CardTitle>Hosting Plans Management</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-muted-foreground">Manage hosting plans, pricing, and server configurations.</p>
        <div className="mt-4 p-4 bg-neon-lime/10 rounded-lg border border-neon-lime/30">
          <p className="text-sm text-neon-lime">Coming Soon: Plan editing, pricing updates, and server status monitoring.</p>
        </div>
      </CardContent>
    </Card>
  );

  const renderSettings = () => (
    <Card className="glass border-neon-blue/30">
      <CardHeader>
        <CardTitle>System Settings</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center justify-between p-4 bg-bg-secondary/50 rounded-lg">
          <div>
            <h4 className="font-medium">Theme Settings</h4>
            <p className="text-sm text-muted-foreground">Manage site appearance and animations</p>
          </div>
          <Badge variant="outline" className="border-neon-blue/30 text-neon-blue">
            Neon Theme
          </Badge>
        </div>
        
        <div className="flex items-center justify-between p-4 bg-bg-secondary/50 rounded-lg">
          <div>
            <h4 className="font-medium">Payment Gateway</h4>
            <p className="text-sm text-muted-foreground">Razorpay integration status</p>
          </div>
          <Badge variant="outline" className="border-neon-lime/30 text-neon-lime">
            Active
          </Badge>
        </div>

        <div className="flex items-center justify-between p-4 bg-bg-secondary/50 rounded-lg">
          <div>
            <h4 className="font-medium">Site Performance</h4>
            <p className="text-sm text-muted-foreground">Optimize loading and animations</p>
          </div>
          <Badge variant="outline" className="border-neon-purple/30 text-neon-purple">
            Optimized
          </Badge>
        </div>
      </CardContent>
    </Card>
  );

  const renderContent = () => {
    switch (activeSection) {
      case "dashboard":
        return renderDashboard();
      case "support":
        return renderSupportChat();
      case "payments":
        return renderPendingPayments();
      case "sales":
        return renderSalesMessages();
      case "notifications":
        return renderNotifications();
      case "users":
        return renderUsers();
      case "settings":
        return renderSettings();
      default:
        return renderDashboard();
    }
  };

  return (
    <div className="min-h-screen bg-bg-primary">
      <div className="flex">
        {/* Sidebar */}
        <motion.div
          initial={{ x: -300 }}
          animate={{ x: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="fixed left-0 top-0 h-screen w-64 bg-bg-secondary glass border-r border-neon-blue/30 z-40"
        >
          <div className="p-6">
            <div className="flex items-center space-x-3 mb-8">
              <div className="w-10 h-10 bg-gradient-to-br from-neon-blue to-neon-purple rounded-lg flex items-center justify-center neon-glow-blue">
                <LayoutDashboard className="w-5 h-5 text-white" />
              </div>
              <div>
                <h2 className="neon-gradient-text">RadheCraft</h2>
                <p className="text-xs text-muted-foreground">Admin Panel</p>
              </div>
            </div>

            <nav className="space-y-2">
              {sidebarItems.map((item, index) => (
                <motion.button
                  key={item.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  onClick={() => setActiveSection(item.id)}
                  className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-300 ${
                    activeSection === item.id
                      ? 'bg-neon-blue/20 border border-neon-blue/30 text-neon-blue neon-glow-blue'
                      : 'hover:bg-bg-tertiary/50 border border-transparent'
                  }`}
                >
                  <item.icon className="w-5 h-5" />
                  <span>{item.label}</span>
                </motion.button>
              ))}
            </nav>

            <Separator className="my-6 bg-neon-blue/20" />

            <Button
              onClick={onLogout}
              variant="outline"
              className="w-full border-neon-pink/30 text-neon-pink hover:bg-neon-pink/10"
            >
              <LogOut className="w-4 h-4 mr-2" />
              Logout
            </Button>
          </div>
        </motion.div>

        {/* Main Content */}
        <div className="flex-1 ml-64">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="bg-bg-secondary/50 glass border-b border-neon-blue/30 p-6"
          >
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl neon-gradient-text">
                  {sidebarItems.find(item => item.id === activeSection)?.label || "Dashboard"}
                </h1>
                <p className="text-muted-foreground mt-1">
                  Welcome to RadheCraft Admin Panel
                </p>
              </div>
              <div className="flex items-center space-x-4">
                <Badge variant="outline" className="border-neon-lime/30 text-neon-lime">
                  <CheckCircle className="w-3 h-3 mr-1" />
                  System Online
                </Badge>
              </div>
            </div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="p-6"
          >
            {renderContent()}
          </motion.div>
        </div>
      </div>
    </div>
  );
}