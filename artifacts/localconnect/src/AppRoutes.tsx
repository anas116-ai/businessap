import { Switch, Route } from "wouter";
import { AppLayout } from "@/components/layout/AppLayout";
import { Home } from "@/pages/home";
import { Jobs } from "@/pages/jobs";
import { JobDetail } from "@/pages/job-detail";
import { JobPost } from "@/pages/job-post";
import { Businesses } from "@/pages/businesses";
import { BusinessDetail } from "@/pages/business-detail";
import { Products } from "@/pages/products";
import { ProductDetail } from "@/pages/product-detail";
import { ProductSell } from "@/pages/product-sell";
import { Services } from "@/pages/services";
import { Properties } from "@/pages/properties";
import { Events } from "@/pages/events";
import { Announcements } from "@/pages/announcements";
import { Profile } from "@/pages/profile";
import { Login } from "@/pages/login";
import { Register } from "@/pages/register";
import { MyApplications } from "@/pages/my-applications";
import { MyBookings } from "@/pages/my-bookings";
import { Bookmarks } from "@/pages/bookmarks";

export function AppRoutes() {
  return (
    <AppLayout>
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/login" component={Login} />
        <Route path="/register" component={Register} />

        <Route path="/jobs/post" component={JobPost} />
        <Route path="/jobs/:id" component={JobDetail} />
        <Route path="/jobs" component={Jobs} />

        <Route path="/businesses/:id" component={BusinessDetail} />
        <Route path="/businesses" component={Businesses} />

        <Route path="/products/sell" component={ProductSell} />
        <Route path="/products/:id" component={ProductDetail} />
        <Route path="/products" component={Products} />

        <Route path="/services" component={Services} />
        <Route path="/properties" component={Properties} />
        <Route path="/events" component={Events} />
        <Route path="/announcements" component={Announcements} />
        <Route path="/bookmarks" component={Bookmarks} />
        <Route path="/profile" component={Profile} />

        <Route path="/my/applications" component={MyApplications} />
        <Route path="/my/bookings" component={MyBookings} />

        <Route path="/:rest*">
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <h1 className="text-4xl font-bold font-display text-primary mb-4">404</h1>
            <p className="text-xl text-muted-foreground mb-8">Page not found</p>
          </div>
        </Route>
      </Switch>
    </AppLayout>
  );
}
