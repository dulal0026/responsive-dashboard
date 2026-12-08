import DashboardSidebar from
  "@/components/dashboard/DashboardSidebar";

import DashboardHeader from
  "@/components/dashboard/DashboardHeader";

import StatCard from
  "@/components/dashboard/StatCard";

import RevenueChart from
  "@/components/dashboard/RevenueChart";

import RecentOrders from
  "@/components/dashboard/RecentOrders";

import Alert from
  "@/components/ui/Alert";

import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/Card";

import { dashboardStats } from "@/data/dashboard";

const inventoryItems = [
  {
    name: "Mango Tree",
    stock: 24,
    capacity: 50,
  },
  {
    name: "Red Rose",
    stock: 3,
    capacity: 50,
  },
  {
    name: "Snake Plant",
    stock: 12,
    capacity: 50,
  },
];

export default function DashboardDemoPage() {
  return (
    <div
      className="
        flex min-h-screen
        bg-background text-foreground
      "
    >
      <DashboardSidebar />

      <div className="min-w-0 flex-1">
        <DashboardHeader />

        <main
          className="
            mx-auto max-w-7xl
            space-y-6 px-4 py-6
            sm:px-gutter
          "
        >
          {/* Page heading */}

          <div>
            <h1 className="text-heading font-bold tracking-heading">
              Dashboard
            </h1>

            <p className="mt-1 text-muted-foreground">
              Welcome back, Administrator.
            </p>
          </div>

          {/* Notification */}

          <Alert
            variant="warning"
            title="Low inventory alert"
            description="Red Rose has only 3 units remaining in stock."
          />

          {/* Statistics */}

          <section
            aria-label="Business statistics"
            className="
              grid grid-cols-1
              gap-4 xs:grid-cols-2
              xl:grid-cols-4
            "
          >
            {dashboardStats.map((stat) => (
              <StatCard
                key={stat.title}
                {...stat}
              />
            ))}
          </section>

          {/* Revenue and inventory */}

          <section
            className="
              grid grid-cols-1
              items-start gap-gutter
              xl:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]
            "
          >
            <RevenueChart />

            <Card>
              <CardHeader>
                <CardTitle>
                  Inventory Overview
                </CardTitle>

                <CardDescription>
                  Current stock availability
                </CardDescription>
              </CardHeader>

              <CardContent className="space-y-6">
                {inventoryItems.map((item) => {
                  const percentage =
                    (item.stock / item.capacity) * 100;

                  return (
                    <div
                      key={item.name}
                      className="space-y-2"
                    >
                      <div className="flex items-center justify-between gap-3">
                        <span className="text-sm font-medium">
                          {item.name}
                        </span>

                        <span className="text-xs text-muted-foreground">
                          {item.stock} units
                        </span>
                      </div>

                      <div
                        role="progressbar"
                        aria-label={`${item.name} inventory`}
                        aria-valuemin={0}
                        aria-valuemax={item.capacity}
                        aria-valuenow={item.stock}
                        className="
                          h-2 overflow-hidden
                          rounded-full bg-muted
                        "
                      >
                        <div
                          style={{
                            width: `${percentage}%`,
                          }}
                          className={
                            item.stock <= 5
                              ? "h-full rounded-full bg-danger"
                              : "h-full rounded-full bg-primary"
                          }
                        />
                      </div>
                    </div>
                  );
                })}
              </CardContent>
            </Card>
          </section>

          {/* Recent orders */}

          <RecentOrders />

          {/* Footer */}

          <footer className="border-t border-border py-4">
            <p className="text-center text-xs text-muted-foreground">
              Tree Shop Admin Dashboard
            </p>
          </footer>
        </main>
      </div>
    </div>
  );
}