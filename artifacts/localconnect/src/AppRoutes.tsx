import { Switch, Route } from "wouter";
import { AppLayout } from "@/components/layout/AppLayout";
import { Home } from "@/pages/home";
import { Jobs } from "@/pages/jobs";
import { JobDetail } from "@/pages/job-detail";
import { JobPost } from "@/pages/job-post";
import { Businesses } from "@/pages/businesses";
import { BusinessDetail } from "@/pages/business-detail";
import { BusinessRegister } from "@/pages/business-register";
import { Products } from "@/pages/products";
import { ProductDetail } from "@/pages/product-detail";
import { ProductSell } from "@/pages/product-sell";
import { Services } from "@/pages/services";
import { ServiceDetail } from "@/pages/service-detail";
import { ServiceList } from "@/pages/service-list";
import { Properties } from "@/pages/properties";
import { PropertyDetail } from "@/pages/property-detail";
import { PropertyList } from "@/pages/property-list";
import { Events } from "@/pages/events";
import { EventDetail } from "@/pages/event-detail";
import { Announcements } from "@/pages/announcements";
import { Profile } from "@/pages/profile";
import { Login } from "@/pages/login";
import { Register } from "@/pages/register";
import { MyApplications } from "@/pages/my-applications";
import { MyBookings } from "@/pages/my-bookings";
import { Bookmarks } from "@/pages/bookmarks";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Home as HomeIcon } from "lucide-react";

function NotFound() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center py-24 text-center animate-in fade-in duration-500">
      <div className="w-20 h-20 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-6">
        <span className="text-4xl font-display font-black text-primary">404</span>
      </div>
      <h1 className="text-2xl font-display font-bold mb-2">Page not found</h1>
      <p className="text-muted-foreground mb-8">The page you're looking for doesn't exist.</p>
      <Link href="/"><Button className="gap-2"><HomeIcon className="h-4 w-4" />Back to Home</Button></Link>
    </div>
  );
}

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

        <Route path="/businesses/register" component={BusinessRegister} />
        <Route path="/businesses/:id" component={BusinessDetail} />
        <Route path="/businesses" component={Businesses} />

        <Route path="/products/sell" component={ProductSell} />
        <Route path="/products/:id" component={ProductDetail} />
        <Route path="/products" component={Products} />

        <Route path="/services/list" component={ServiceList} />
        <Route path="/services/:id" component={ServiceDetail} />
        <Route path="/services" component={Services} />

        <Route path="/properties/list" component={PropertyList} />
        <Route path="/properties/:id" component={PropertyDetail} />
        <Route path="/properties" component={Properties} />

        <Route path="/events/:id" component={EventDetail} />
        <Route path="/events" component={Events} />

        <Route path="/announcements" component={Announcements} />
        <Route path="/bookmarks" component={Bookmarks} />
        <Route path="/profile" component={Profile} />

        <Route path="/my/applications" component={MyApplications} />
        <Route path="/my/bookings" component={MyBookings} />

        <Route path="/:rest*" component={NotFound} />
      </Switch>
    </AppLayout>
  );
}
