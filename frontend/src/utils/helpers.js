// Format date to local string
export const formatDate = dateString => {
  if (!dateString) return "-";
  return new Date(dateString).toLocaleDateString();
};

// Format number with commas
export const formatNumber = number => {
  if (number === undefined || number === null) return "0";
  return number.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
};

// Truncate text with ellipsis
export const truncateText = (text, maxLength = 50) => {
  if (!text) return "";
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength) + "...";
};

// Get plan limits
export const getPlanLimits = plan => {
  const limits = {
    free: { maxWorkflows: 1, maxRuns: 50 },
    starter: { maxWorkflows: 5, maxRuns: 500 },
    business: { maxWorkflows: Infinity, maxRuns: Infinity },
  };
  return limits[plan] || limits.free;
};

// Check if user can create more workflows
export const canCreateWorkflow = (user, currentWorkflowCount) => {
  const limits = getPlanLimits(user?.plan);
  return currentWorkflowCount < limits.maxWorkflows;
};

// Check if user can run more workflows
export const canRunWorkflow = (user, currentRunCount) => {
  const limits = getPlanLimits(user?.plan);
  return currentRunCount < limits.maxRuns;
};

// Get percentage of usage
export const getUsagePercentage = (user, currentCount, type = "runs") => {
  const limits = getPlanLimits(user?.plan);
  const max = type === "runs" ? limits.maxRuns : limits.maxWorkflows;
  if (max === Infinity) return 0;
  return Math.min((currentCount / max) * 100, 100);
};

// Capitalize first letter
export const capitalize = string => {
  if (!string) return "";
  return string.charAt(0).toUpperCase() + string.slice(1);
};

// Debounce function for search inputs
export const debounce = (func, wait) => {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
};

// Validate email format
export const isValidEmail = email => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

// Format currency (ETB)
export const formatCurrency = amount => {
  return new Intl.NumberFormat("et-ET", {
    style: "currency",
    currency: "ETB",
  }).format(amount);
};
