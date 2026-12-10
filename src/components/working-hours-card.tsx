import { useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { AppButton } from '@/components/ui/app-button';
import { Card } from '@/components/ui/card';
import { FormTextInput } from '@/components/ui/form-text-input';
import { InlineAlert } from '@/components/ui/inline-alert';
import { AvailabilitySwitch } from '@/components/availability-switch';
import { Spacing } from '@/constants/theme';
import { ApiError } from '@/services/api';
import { getWorkingHours, updateWorkingHours, type Restaurant, type WorkingHoursDay } from '@/services/restaurants';
import { t } from '@/i18n';

const TIME_PATTERN = /^([01]\d|2[0-3]):([0-5]\d)$/;

/** Monday-first day labels, indexed 0…6; the editor renders the week in this order. */
const DAY_KEYS = [
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
  'Sunday',
] as const;

/** A fresh all-closed week (Faz 5.2's "never" state) or the saved one. */
function defaultWeek(saved: WorkingHoursDay[]): WorkingHoursDay[] {
  return DAY_KEYS.map((_, day) => {
    const row = saved.find((candidate) => candidate.day === day);
    return row ?? { day, opens: '09:00', closes: '23:00', isOpen: false };
  });
}

/**
 * Faz 5.2: the weekly working-hours editor. Times are wall-clock Istanbul "HH:mm"; a close
 * time earlier than the open time is the overnight shift (the backend reads it the same
 * way). Saving sends the whole week (7 rows, Monday first) — PUT replaces it wholesale.
 * All switches off is a valid state: "never open" beats the status flag when configured.
 */
export function WorkingHoursCard({ restaurant, onSaved }: { restaurant: Restaurant; onSaved?: () => void }) {
  const [week, setWeek] = useState<WorkingHoursDay[]>(() => defaultWeek([]));
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    getWorkingHours(restaurant.id)
      .then((saved) => {
        if (active) setWeek(defaultWeek(saved));
      })
      .catch(() => {
        // An owner without a configured week starts from the all-closed defaults.
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [restaurant.id]);

  const change = (day: number, changes: Partial<WorkingHoursDay>) => {
    setWeek((current) => current.map((row) => (row.day === day ? { ...row, ...changes } : row)));
  };

  const save = async () => {
    setError(null);
    for (const row of week) {
      if (row.isOpen && (!TIME_PATTERN.test(row.opens) || !TIME_PATTERN.test(row.closes))) {
        setError(t('Opening and closing times must be HH:mm'));
        return;
      }
    }
    setSaving(true);
    try {
      await updateWorkingHours(restaurant.id, week);
      onSaved?.();
    } catch (cause) {
      setError(cause instanceof ApiError ? cause.message : t('Something went wrong. Please try again.'));
    } finally {
      setSaving(false);
    }
  };

  return (
    <Card testID="working-hours-card">
      <ThemedText type="defaultBold">{t('Working hours')}</ThemedText>
      <ThemedText type="small" themeColor="textSecondary">
        {t('Istanbul time. A closing time earlier than the opening time runs into the next day.')}
      </ThemedText>
      {loading ? (
        <ThemedText type="small" themeColor="textSecondary">{t('Loading…')}</ThemedText>
      ) : (
        <View style={styles.rows}>
          {week.map((row) => (
            <View key={row.day} style={styles.row}>
              <View style={styles.dayLabel}>
                <ThemedText type="small" numberOfLines={1}>
                  {t(DAY_KEYS[row.day])}
                </ThemedText>
              </View>
              <View style={styles.times}>
                <FormTextInput
                  testID={`working-hours-opens-${row.day}`}
                  label={t('Opens')}
                  value={row.opens}
                  onChangeText={(text) => change(row.day, { opens: text })}
                  keyboardType="decimal-pad"
                  editable={row.isOpen}
                />
                <FormTextInput
                  testID={`working-hours-closes-${row.day}`}
                  label={t('Closes')}
                  value={row.closes}
                  onChangeText={(text) => change(row.day, { closes: text })}
                  keyboardType="decimal-pad"
                  editable={row.isOpen}
                />
              </View>
              <AvailabilitySwitch
                testID={`working-hours-open-${row.day}`}
                value={row.isOpen}
                busy={saving}
                accessibilityLabel={t(DAY_KEYS[row.day])}
                onToggle={() => change(row.day, { isOpen: !row.isOpen })}
              />
            </View>
          ))}
        </View>
      )}
      {error ? <InlineAlert testID="working-hours-error" tone="danger" message={error} /> : null}
      <View style={styles.actions}>
        <AppButton
          testID="working-hours-save"
          title={t('Save hours')}
          size="sm"
          loading={saving}
          disabled={loading}
          onPress={() => void save()}
        />
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  rows: { gap: Spacing.two, marginTop: Spacing.two },
  row: { flexDirection: 'row', alignItems: 'center', gap: Spacing.two },
  dayLabel: { width: 88 },
  times: { flex: 1, flexDirection: 'row', gap: Spacing.two },
  actions: { flexDirection: 'row', justifyContent: 'flex-end', marginTop: Spacing.three },
});
