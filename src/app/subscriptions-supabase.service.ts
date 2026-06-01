import { Injectable, inject, signal } from '@angular/core';

import { supabase } from './supabase.client';

import { Subscription } from './interface';
import { AuthService } from './auth.service';

@Injectable({
    providedIn: 'root'
})
export class SubscriptionSupabaseService {

    supabase = supabase;

    private authService = inject(AuthService);

    // Reactive subscriptions signal
    subscriptions = signal<Subscription[]>([]);

    constructor() {

        this.getSubscriptions();

        // Realtime listener
        this.supabase
            .channel('subscriptions-channel')
            .on(
                'postgres_changes',
                {
                    event: '*',
                    schema: 'public',
                    table: 'subscriptions'
                },
                () => {
                    this.getSubscriptions();
                }
            )
            .subscribe();
    }

    // Fetch ONLY current user's subscriptions
    async getSubscriptions() {
        console.log('Current user:', this.authService.currentUser);
        const user = this.authService.currentUser;

        if (!user) {
            this.subscriptions.set([]);
            return;
        }

        const { data, error } = await this.supabase
            .from('subscriptions')
            .select('*')
            .eq('user_id', user.id)
            .order('createdAt', { ascending: false });

        if (error) {
            console.error(error);
            return;
        }

        this.subscriptions.set(data as Subscription[]);
    }

    // Add subscription
    async addSubscription(sub: Subscription) {

        const user = this.authService.currentUser;

        if (!user) {
            console.error('No authenticated user');
            return;
        }

        const { error } = await this.supabase
            .from('subscriptions')
            .insert({

                user_id: user.id,

                name: sub.name,

                cost: sub.cost,

                billingCycle: sub.billingCycle,

                startDate: sub.startDate,

                category: sub.category || 'Entertainment',

                createdAt: new Date()
            });

        if (error) {
            throw error;
        }
    }

    // Update ONLY user's subscription
    async updateSubscription(sub: Subscription) {

        const user = this.authService.currentUser;

        if (!user) {
            return;
        }

        const { error } = await this.supabase
            .from('subscriptions')
            .update({

                name: sub.name,

                cost: sub.cost,

                billingCycle: sub.billingCycle,

                startDate: sub.startDate,

                category: sub.category || 'Entertainment'
            })
            .eq('id', sub.id)
            .eq('user_id', user.id);

        if (error) {
            throw error;
        }
    }

    // Delete ONLY user's subscription
    async deleteSubscription(id: string) {

        const user = this.authService.currentUser;

        if (!user) {
            return;
        }

        const { error } = await this.supabase
            .from('subscriptions')
            .delete()
            .eq('id', id)
            .eq('user_id', user.id);

        if (error) {
            throw error;
        }
    }
}