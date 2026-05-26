import { Injectable, signal } from '@angular/core';
import {
    createClient,
    SupabaseClient
} from '@supabase/supabase-js';

import { environment } from '../environments/environment';

import { Subscription } from './interface';

@Injectable({
    providedIn: 'root'
})
export class SubscriptionSupabaseService {

    supabase: SupabaseClient = createClient(
        environment.supabaseUrl,
        environment.supabaseKey
    );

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

    // Fetch subscriptions
    async getSubscriptions() {

        const { data, error } = await this.supabase
            .from('subscriptions')
            .select('*')
            .order('createdAt', { ascending: false });

        if (error) {
            console.error(error);
            return;
        }

        this.subscriptions.set(data as Subscription[]);
    }

    // Add subscription
    async addSubscription(sub: Subscription) {

        const { error } = await this.supabase
            .from('subscriptions')
            .insert({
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

    // Update subscription
    async updateSubscription(sub: Subscription) {

        const { error } = await this.supabase
            .from('subscriptions')
            .update({
                name: sub.name,
                cost: sub.cost,
                billingCycle: sub.billingCycle,
                startDate: sub.startDate,
                category: sub.category || 'Entertainment'
            })
            .eq('id', sub.id);

        if (error) {
            throw error;
        }
    }

    // Delete subscription
    async deleteSubscription(id: string) {

        const { error } = await this.supabase
            .from('subscriptions')
            .delete()
            .eq('id', id);

        if (error) {
            throw error;
        }
    }
}